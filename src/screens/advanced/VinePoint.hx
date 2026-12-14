package screens.advanced;

import bh.multianim.ExtCatalog;
import bh.multianim.Extensions;

/**
	An integration point written outside hx-multianim, as a library would write one: `ext vine(...)`, a rope that
	hangs from where it is placed and sways, simulated as a chain of points (Verlet).

	A point is three things:
	1. Its description (`INFO`): the inputs a `.manim` may set, typed as a shader's parameters are; the outputs it
	   gives (settled ones a `.manim` may read, live ones only game code reads); its events; its licence. Tools read
	   it with no Heaps: this demo's control panel is drawn from it.
	2. The element it makes for each `ext vine(...)` (`VineElement`): `set` takes an input as it changes, `out` and
	   `point` give the settled outputs, `advance` is the screen's clock, `handle` is the object game code gets.
	3. `install()`, which registers it: `Extensions.register`.
**/
class VinePoint {
	public static final INFO:ExtPointInfo = {
		name: "vine",
		says: "A rope, vine or chain that hangs from where it is placed and sways in the wind",
		library: "hx-multianim-playground",
		install: "screens.advanced.VinePoint.install()",
		handle: "screens.advanced.VinePoint.VineElement",
		files: [],
		inputs: [
			{name: "style", type: CFWord, defaultValue: "vine", choices: ["vine", "rope", "chain"], label: "Style"},
			{name: "length", type: CFFloat, defaultValue: 160., min: 40, max: 220, step: 1, unit: "px", label: "Length"},
			{name: "segments", type: CFInt, defaultValue: 14, min: 4, max: 40, step: 1, label: "Segments"},
			{name: "stiffness", type: CFFloat, defaultValue: 0.6, min: 0, max: 1, step: 0.05, label: "Stiffness"},
			{name: "gravity", type: CFFloat, defaultValue: 600., min: 0, max: 1500, step: 10, unit: "px/s^2", label: "Gravity"},
			{name: "wind", type: CFFloat, defaultValue: 60., min: -300, max: 300, step: 5, unit: "px/s^2", label: "Wind"},
			{name: "gust", type: CFFloat, defaultValue: 0.5, min: 0, max: 1, step: 0.05, label: "Gusts"},
			{name: "width", type: CFFloat, defaultValue: 5., min: 1, max: 14, step: 0.5, unit: "px", label: "Width"},
			{name: "color", type: CFColor, defaultValue: 0xFF5DAA3C, label: "Colour"},
			{name: "leaves", type: CFBool, defaultValue: true, label: "Leaves"},
		],
		outputs: [
			{name: "restLength", type: OutFloat, settled: true, says: "How long it hangs, in pixels"},
			{name: "segmentLength", type: OutFloat, settled: true, says: "The length of one segment"},
			{name: "anchor", type: OutPoint, settled: true, says: "Where it hangs from"},
			{name: "restTip", type: OutPoint, settled: true, says: "Where its end hangs when still"},
			{name: "size", type: OutSize, settled: true, says: "The box it takes"},
			{name: "tip", type: OutPoint, settled: false, says: "Where its end is now"},
			{name: "stretch", type: OutFloat, settled: false, says: "How far its end is from the anchor, over its length"},
		],
		events: [
			{name: "grabbed", says: "Game code took hold of its end"},
			{name: "snapped", says: "Pulled past 1.6 times its length, it slipped free"},
		],
		licence: {name: "MIT", url: "https://opensource.org/license/mit", personNeedsOne: false},
	};

	/** Registers the point. A game calls its libraries' `install()` once as it starts. **/
	public static function install():Void {
		Extensions.register({info: INFO, create: (args, ctx) -> new VineElement(args)});
	}
}

/**
	One vine: its points, simulated every `advance`, drawn into one `h2d.Graphics`. This is also its handle: game code
	takes it with `result.getExt("rope").handle` and calls `grab`, `dragTo`, `release`, `pluck`, `tipPosition`.
**/
class VineElement implements ExtElement {
	static inline var STEP = 1 / 120;
	static inline var SNAP = 1.6;

	// the inputs, as set
	var style = "vine";
	var length = 160.;
	var segments = 14;
	var stiffness = 0.6;
	var gravity = 600.;
	var wind = 60.;
	var gust = 0.5;
	var width = 5.;
	var color = 0xFF5DAA3C;
	var leaves = true;

	final xs:Array<Float> = [];
	final ys:Array<Float> = [];
	final pxs:Array<Float> = [];
	final pys:Array<Float> = [];
	final g = new h2d.Graphics();
	var time = Math.random() * 100;
	var carried = 0.;
	var held:Null<{x:Float, y:Float}> = null;

	/** Game code's: an event of the point (`grabbed`, `snapped`). **/
	public var onEvent:Null<(name:String) -> Void> = null;

	public function new(args:Map<String, Dynamic>) {
		for (name => value in args)
			apply(name, value);
		reset();
		draw();
	}

	// ---- ExtElement ----

	public var object(get, never):h2d.Object;

	function get_object():h2d.Object
		return g;

	public var handle(get, never):Dynamic;

	function get_handle():Dynamic
		return this;

	public var size(get, never):Null<ExtBox>;

	function get_size():Null<ExtBox>
		return {x: -24, y: 0, width: 48, height: length};

	public function set(input:String, value:Dynamic):Void {
		final before = segments;
		apply(input, value);
		// a new count of points starts again from hanging still; anything else keeps the swing it has
		if (segments != before)
			reset();
		draw();
	}

	public function out(name:String):Dynamic {
		return switch name {
			case "restLength": length;
			case "segmentLength": Math.round(segmentLength() * 100) / 100;
			case "size": {width: 48, height: length};
			case "stretch": stretch();
			default: null;
		};
	}

	/** Settled points only: a `.manim` reads these when it is built and when an input changes. **/
	public function point(name:String):Null<h2d.col.Point> {
		return switch name {
			case "anchor": new h2d.col.Point(0, 0);
			case "restTip": new h2d.col.Point(0, length);
			default: null;
		};
	}

	public function advance(dt:Float):Void {
		carried += Math.min(dt, 0.1);
		while (carried >= STEP) {
			carried -= STEP;
			step(STEP);
		}
		draw();
	}

	public function dispose():Void {
		onEvent = null;
	}

	// ---- The handle, for game code ----

	/** Where its end is now, in its own space (live: a `.manim` never reads it). **/
	public function tipPosition():h2d.col.Point {
		return new h2d.col.Point(xs[segments], ys[segments]);
	}

	/** How far its end is from the anchor, over its length (live). **/
	public function stretch():Float {
		return Math.sqrt(xs[segments] * xs[segments] + ys[segments] * ys[segments]) / length;
	}

	/** Takes hold of its end, which then follows `dragTo` until `release`. **/
	public function grab(x:Float, y:Float):Void {
		held = {x: x, y: y};
		emit("grabbed");
	}

	public function dragTo(x:Float, y:Float):Void {
		if (held != null)
			held = {x: x, y: y};
	}

	public function release():Void {
		held = null;
	}

	public function isHeld():Bool {
		return held != null;
	}

	/** A push on every point, stronger towards its end. **/
	public function pluck(force:Float):Void {
		for (i in 1...segments + 1)
			pxs[i] -= force * (i / segments) * STEP;
	}

	// ---- The simulation ----

	function apply(input:String, value:Dynamic):Void {
		switch input {
			case "style": style = value;
			case "length": length = value;
			case "segments": segments = Std.int(Math.max(2, value));
			case "stiffness": stiffness = value;
			case "gravity": gravity = value;
			case "wind": wind = value;
			case "gust": gust = value;
			case "width": width = value;
			case "color": color = value;
			case "leaves": leaves = value;
			default:
		}
	}

	function segmentLength():Float {
		return length / segments;
	}

	function reset():Void {
		xs.resize(0);
		ys.resize(0);
		pxs.resize(0);
		pys.resize(0);
		final s = segmentLength();
		for (i in 0...segments + 1) {
			xs.push(0);
			ys.push(i * s);
			pxs.push(0);
			pys.push(i * s);
		}
	}

	function step(dt:Float):Void {
		time += dt;
		// wind that comes in gusts: a few slow waves, at least a little left of what was set
		final wave = Math.sin(time * 0.9) * 0.6 + Math.sin(time * 2.3 + 1.7) * 0.3 + Math.sin(time * 5.1) * 0.1;
		final ax = wind * (1 - gust + gust * (0.5 + wave));
		final ay = gravity;
		final damping = 0.995;
		for (i in 1...segments + 1) {
			final vx = (xs[i] - pxs[i]) * damping;
			final vy = (ys[i] - pys[i]) * damping;
			pxs[i] = xs[i];
			pys[i] = ys[i];
			// the end feels the wind most
			final reach = 0.4 + 0.6 * i / segments;
			xs[i] += vx + ax * reach * dt * dt;
			ys[i] += vy + ay * dt * dt;
		}
		final h = held;
		if (h != null) {
			if (Math.sqrt(h.x * h.x + h.y * h.y) > length * SNAP) {
				held = null;
				emit("snapped");
			} else {
				xs[segments] = h.x;
				ys[segments] = h.y;
			}
		}
		final s = segmentLength();
		final rounds = 2 + Std.int(stiffness * 22);
		for (_ in 0...rounds) {
			xs[0] = 0;
			ys[0] = 0;
			for (i in 0...segments) {
				final dx = xs[i + 1] - xs[i];
				final dy = ys[i + 1] - ys[i];
				final d = Math.sqrt(dx * dx + dy * dy);
				if (d < 0.0001)
					continue;
				final diff = (d - s) / d;
				final aFixed = i == 0;
				final bFixed = held != null && i + 1 == segments;
				if (aFixed && bFixed)
					continue;
				final wa = aFixed ? 0. : bFixed ? 1. : 0.5;
				final wb = bFixed ? 0. : aFixed ? 1. : 0.5;
				xs[i] += dx * diff * wa;
				ys[i] += dy * diff * wa;
				xs[i + 1] -= dx * diff * wb;
				ys[i + 1] -= dy * diff * wb;
			}
		}
	}

	function emit(name:String):Void {
		final f = onEvent;
		if (f != null)
			f(name);
	}

	// ---- Drawing ----

	function draw():Void {
		g.clear();
		final rgb = color & 0xFFFFFF;
		final alpha = ((color >>> 24) & 0xFF) / 255;
		switch style {
			case "chain":
				for (i in 0...segments + 1) {
					g.lineStyle(Math.max(1, width * 0.4), rgb, alpha);
					g.drawCircle(xs[i], ys[i], Math.max(2, width * 0.8));
				}
			case "rope":
				g.lineStyle(width, darker(rgb), alpha);
				line();
				g.lineStyle(Math.max(1, width * 0.45), rgb, alpha);
				line();
			default:
				// a stem that thins towards its end
				for (i in 0...segments) {
					final w = width * (1 - 0.6 * i / segments);
					g.lineStyle(w, rgb, alpha);
					g.moveTo(xs[i], ys[i]);
					g.lineTo(xs[i + 1], ys[i + 1]);
				}
				if (leaves) {
					g.lineStyle();
					var i = 2;
					while (i <= segments) {
						final side = (i % 2 == 0) ? 1 : -1;
						final dx = xs[i] - xs[i - 1];
						final dy = ys[i] - ys[i - 1];
						final d = Math.max(0.001, Math.sqrt(dx * dx + dy * dy));
						final nx = -dy / d * side;
						final ny = dx / d * side;
						final r = width * 1.1 + 2;
						g.beginFill(lighter(rgb), alpha);
						g.drawEllipse(xs[i] + nx * r, ys[i] + ny * r, r, r * 0.55, Math.atan2(ny, nx));
						g.endFill();
						i += 2;
					}
				}
		}
		// the knot it hangs from
		g.lineStyle();
		g.beginFill(0x3A2A1A, alpha);
		g.drawCircle(0, 0, Math.max(3, width * 0.7));
		g.endFill();
	}

	function line():Void {
		g.moveTo(xs[0], ys[0]);
		for (i in 1...segments + 1)
			g.lineTo(xs[i], ys[i]);
	}

	static function darker(rgb:Int):Int {
		return (Std.int(((rgb >> 16) & 0xFF) * 0.55) << 16) | (Std.int(((rgb >> 8) & 0xFF) * 0.55) << 8) | Std.int((rgb & 0xFF) * 0.55);
	}

	static function lighter(rgb:Int):Int {
		inline function up(c:Int)
			return Std.int(c + (255 - c) * 0.3);
		return (up((rgb >> 16) & 0xFF) << 16) | (up((rgb >> 8) & 0xFF) << 8) | up(rgb & 0xFF);
	}
}
