package screens.advanced;

import bh.ui.UIElement;
import bh.ui.*;
import bh.ui.UIMultiAnimSlider.UIStandardMultiAnimSlider;
import bh.multianim.MultiAnimBuilder;
import bh.multianim.Extensions;
import bh.multianim.ExtCatalog;
import bh.multianim.ShaderCatalog.ShaderParamInfo;
import bh.base.FontManager;
import screens.advanced.VinePoint.VineElement;

/**
	Integration points: `ext vine(...)` in demos/advanced/extensions.manim, a point written in the playground
	(VinePoint.hx) as a library would write one.

	- Top, by itself: every input bound to a parameter; the panel on the right is drawn from the point's
	  description (`ExtCatalog.find("vine")`), and each control calls `setParameter`, which sets the input in place.
	- Bottom, by game logic: this screen takes the rope (`getExt("rope")`) and drags its end through the handle,
	  reads its live outputs and hears its events.
	- Uninstall takes the point away (`Extensions.unregister`): the same file then draws a marked box where each
	  vine was (`Extensions.whenMissing = Box`, as a playground or a check build has it).
**/
class ExtensionsDemoScreen extends DemoScreenBase {
	static inline var PANEL_X = 790;
	static inline var GRAB_RADIUS = 26.;

	var demoBuilder:Null<MultiAnimBuilder>;
	var garden:Null<BuilderResult>;
	var grabScene:Null<BuilderResult>;
	var panel:Null<h2d.Object>;
	var sparks:Null<h2d.Graphics>;
	var status:Null<h2d.Text>;
	var events:Null<h2d.Text>;
	var installButton:Null<h2d.Text>;

	/** The values the panel has set, by input: kept over a rebuild. **/
	final values:Map<String, Dynamic> = [];
	final sliders:Array<{slider:UIStandardMultiAnimSlider, def:ShaderParamInfo, label:h2d.Text}> = [];
	final refreshers:Array<() -> Void> = [];
	final sparkList:Array<{x:Float, y:Float, vx:Float, vy:Float, life:Float}> = [];
	final eventLines:Array<String> = [];
	var wasDown = false;

	override public function load():Void {
		setupDemo("Integration Points", "ext vine(...): a point written in the playground, set from parameters by itself, or driven by game logic");

		VinePoint.install();
		// a playground draws a marked box for a point not installed; a game's build would fail, naming the library
		Extensions.whenMissing = Box;

		demoBuilder = screenManager.buildFromResourceName("demos/advanced/extensions.manim", false);
		buildScenes();
		buildPanel();
	}

	// ---- The two scenes ----

	function buildScenes():Void {
		final b = demoBuilder;
		if (b == null)
			return;
		final g = garden;
		if (g != null)
			g.object.remove();
		final s = grabScene;
		if (s != null)
			s.object.remove();

		garden = b.buildWithParameters("vineGarden", values.copy(), null, null, true);
		garden.object.setPosition(40, 120);
		addBuilderResult(garden);

		grabScene = b.buildWithParameters("vineGrab", [], null, null, true);
		grabScene.object.setPosition(40, 450);
		addBuilderResult(grabScene);

		final rope = theRope();
		if (rope != null)
			rope.onEvent = name -> {
				logEvent(name);
				if (name == "snapped")
					burst(rope);
			};

		if (sparks == null) {
			sparks = new h2d.Graphics();
			addObjectToLayer(sparks, DefaultLayer);
		}
		if (status == null) {
			status = text("", 0xFFCCCCCC);
			status.setPosition(40, 676);
			addObjectToLayer(status, DefaultLayer);
			events = text("", 0xFF8FB8DE);
			events.setPosition(560, 500);
			addObjectToLayer(events, DefaultLayer);
		}
	}

	/** The rope's handle, or null when the point is not installed (a box has none). **/
	function theRope():Null<VineElement> {
		final s = grabScene;
		if (s == null)
			return null;
		final e = s.getExt("rope");
		return e == null ? null : (cast e.handle : VineElement);
	}

	// ---- The panel, drawn from the point's description ----

	function buildPanel():Void {
		final info = ExtCatalog.find("vine");
		if (info == null)
			return;
		final root = new h2d.Object();
		panel = root;
		addObjectToLayer(root, DefaultLayer);
		root.setPosition(PANEL_X, 112);

		var y = 0.;
		heading(root, 'ext ${info.name}', 0, y);
		y += 22;
		final says = text(info.says + '\n${info.library}, licence ${info.licence.name}' + (info.licence.personNeedsOne ? ' (each person needs a licence)' : ''), 0xFF999999, root);
		says.maxWidth = 460;
		says.y = y;
		y += 58;

		heading(root, "Inputs: the panel sets the parameters bound to them", 0, y, 0xFF7FDBDA);
		y += 22;
		for (def in info.inputs) {
			if (!values.exists(def.name))
				values.set(def.name, def.defaultValue);
			final label = text("", 0xFFDDDDDD, root);
			label.setPosition(0, y + 3);
			switch def.type {
				case CFFloat | CFInt if (def.min != null && def.max != null):
					final slider = addSlider(stdBuilder, null, 0);
					slider.min = def.min;
					slider.max = def.max;
					slider.step = def.step ?? 0;
					slider.setFloatValue(values.get(def.name));
					addElement(slider, DefaultLayer);
					slider.getObject().setPosition(PANEL_X + 160, 112 + y);
					sliders.push({slider: slider, def: def, label: label});
				case CFWord if (def.choices != null):
					var x = 160.;
					for (choice in def.choices) {
						final c = choice;
						x += chip(root, c, x, y, () -> values.get(def.name) == c, () -> setInput(def, c)) + 6;
					}
				case CFBool:
					chip(root, "yes", 160, y, () -> values.get(def.name) == true, () -> setInput(def, true));
					chip(root, "no", 200, y, () -> values.get(def.name) != true, () -> setInput(def, false));
				case CFColor:
					var x = 160.;
					for (c in [0xFF5DAA3C, 0xFFC9A26B, 0xFFD2691E, 0xFF8FB8DE, 0xFFE06C9F, 0xFFDDDDDD]) {
						swatch(root, c, x, y, () -> values.get(def.name) == c, () -> setInput(def, c));
						x += 26;
					}
				default:
			}
			refreshers.push(() -> label.text = labelOf(def));
			y += 26;
		}

		y += 6;
		heading(root, "Outputs", 0, y, 0xFF7FDBDA);
		y += 20;
		for (o in info.outputs) {
			final t = text('${o.name}  ${o.settled ? "settled: a .manim may read it" : "live: game code only"}  -  ${o.says}', o.settled ? 0xFFFFD166 : 0xFF8FB8DE, root);
			t.setPosition(0, y);
			y += 15;
		}
		y += 6;
		heading(root, "Events (game code only)", 0, y, 0xFF7FDBDA);
		y += 20;
		for (e in info.events) {
			text('${e.name}  -  ${e.says}', 0xFF8FB8DE, root).setPosition(0, y);
			y += 15;
		}

		y += 12;
		final toggle = text("", 0xFFFFFFFF, root);
		installButton = toggle;
		toggle.setPosition(0, y);
		final hit = new h2d.Interactive(300, 18, toggle);
		hit.onClick = _ -> toggleInstalled();
		hit.cursor = Button;
		refreshers.push(() -> {
			final on = Extensions.isInstalled("vine");
			toggle.text = on ? "[ Uninstall vine ]  the file then draws a marked box for each" : "[ Install vine ]";
			toggle.textColor = on ? 0xFFFF9F7F : 0xFF9FFF7F;
		});
		refresh();
	}

	function setInput(def:ShaderParamInfo, value:Dynamic):Void {
		values.set(def.name, value);
		final g = garden;
		if (g != null)
			g.setParameter(def.name, value);
		refresh();
	}

	function toggleInstalled():Void {
		if (Extensions.isInstalled("vine"))
			Extensions.unregister("vine");
		else
			VinePoint.install();
		buildScenes();
		refresh();
		logEvent(Extensions.isInstalled("vine") ? "installed: the scenes built again" : "uninstalled: the scenes built again");
	}

	function refresh():Void {
		for (r in refreshers)
			r();
	}

	function labelOf(def:ShaderParamInfo):String {
		final v:Dynamic = values.get(def.name);
		final shown = switch def.type {
			case CFFloat: Std.string(Math.round(v * 100) / 100);
			case CFColor: "#" + StringTools.hex((v : Int) & 0xFFFFFF, 6);
			default: Std.string(v);
		};
		return '${def.label ?? def.name}  ' + shown + (def.unit != null ? ' ${def.unit}' : '');
	}

	override public function onScreenEvent(event:UIScreenEvent, source:Null<UIElement>):Void {
		switch event {
			case UIChangeFloatValue(v):
				for (s in sliders)
					if (s.slider == source) {
						setInput(s.def, s.def.type.match(CFInt) ? Std.int(Math.round(v)) : v);
					}
			default:
		}
	}

	// ---- Game logic: the rope, through its handle ----

	override public function update(dt:Float):Void {
		super.update(dt);
		updateSparks(dt);
		final rope = theRope();
		final st = status;
		if (rope == null) {
			if (st != null)
				st.text = "The rope's point is not installed: getExt(\"rope\") has no handle, and the file drew a box";
			return;
		}
		final s2d = Main.instance.s2d;
		final local = rope.object.globalToLocal(new h2d.col.Point(s2d.mouseX, s2d.mouseY));
		final down = hxd.Key.isDown(hxd.Key.MOUSE_LEFT);
		final tip = rope.tipPosition();
		if (down && !wasDown) {
			final dx = local.x - tip.x;
			final dy = local.y - tip.y;
			if (dx * dx + dy * dy < GRAB_RADIUS * GRAB_RADIUS)
				rope.grab(local.x, local.y);
		} else if (down && rope.isHeld()) {
			rope.dragTo(local.x, local.y);
		} else if (!down && rope.isHeld()) {
			rope.release();
		}
		wasDown = down;
		// live outputs: read by game code every frame, never by the .manim
		if (st != null)
			st.text = 'Live, read through the handle: tip ${Math.round(tip.x)}, ${Math.round(tip.y)}, stretch ${Math.round(rope.stretch() * 100)}%'
				+ (rope.isHeld() ? ", held" : ". Drag the end of the rope.");
	}

	function burst(rope:VineElement):Void {
		final g = sparks;
		if (g == null)
			return;
		final tip = rope.tipPosition();
		final at = rope.object.localToGlobal(new h2d.col.Point(tip.x, tip.y));
		final local = g.globalToLocal(at);
		for (i in 0...16) {
			final a = Math.random() * Math.PI * 2;
			final v = 60 + Math.random() * 140;
			sparkList.push({x: local.x, y: local.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.6 + Math.random() * 0.4});
		}
	}

	function updateSparks(dt:Float):Void {
		final g = sparks;
		if (g == null)
			return;
		g.clear();
		var i = sparkList.length;
		while (i-- > 0) {
			final p = sparkList[i];
			p.life -= dt;
			if (p.life <= 0) {
				sparkList.splice(i, 1);
				continue;
			}
			p.vy += 300 * dt;
			p.x += p.vx * dt;
			p.y += p.vy * dt;
			g.beginFill(0xFFD166, Math.min(1, p.life * 1.5));
			g.drawCircle(p.x, p.y, 2);
			g.endFill();
		}
	}

	function logEvent(line:String):Void {
		eventLines.unshift(line);
		if (eventLines.length > 6)
			eventLines.pop();
		final e = events;
		if (e != null)
			e.text = "Events (onEvent):\n" + eventLines.join("\n");
	}

	// ---- Small drawing helpers ----

	function text(s:String, color:Int, ?parent:h2d.Object):h2d.Text {
		final t = new h2d.Text(FontManager.getFontByName("m6x11"), parent);
		t.text = s;
		t.textColor = color;
		return t;
	}

	function heading(parent:h2d.Object, s:String, x:Float, y:Float, color:Int = 0xFFFFFFFF):Void {
		final t = new h2d.Text(FontManager.getFontByName("exo2_light_14"), parent);
		t.text = s;
		t.textColor = color;
		t.setPosition(x, y);
	}

	/** A word to click, lit when `on` says so. Gives its width. **/
	function chip(parent:h2d.Object, word:String, x:Float, y:Float, on:() -> Bool, click:() -> Void):Float {
		final t = text(word, 0xFFFFFFFF, parent);
		final w = t.textWidth + 12;
		final bg = new h2d.Graphics(parent);
		bg.setPosition(x, y);
		parent.addChild(t);
		t.setPosition(x + 6, y + 3);
		final hit = new h2d.Interactive(w, 20, bg);
		hit.cursor = Button;
		hit.onClick = _ -> click();
		refreshers.push(() -> {
			bg.clear();
			final lit = on();
			bg.beginFill(lit ? 0x2F6F8F : 0x333333, 1);
			bg.drawRect(0, 0, w, 20);
			bg.endFill();
			t.textColor = lit ? 0xFFFFFFFF : 0xFFAAAAAA;
		});
		return w;
	}

	function swatch(parent:h2d.Object, color:Int, x:Float, y:Float, on:() -> Bool, click:() -> Void):Void {
		final bg = new h2d.Graphics(parent);
		bg.setPosition(x, y);
		final hit = new h2d.Interactive(20, 20, bg);
		hit.cursor = Button;
		hit.onClick = _ -> click();
		refreshers.push(() -> {
			bg.clear();
			if (on()) {
				bg.beginFill(0xFFFFFF, 1);
				bg.drawRect(-2, -2, 24, 24);
				bg.endFill();
			}
			bg.beginFill(color & 0xFFFFFF, 1);
			bg.drawRect(0, 0, 20, 20);
			bg.endFill();
		});
	}

	override public function onClear():Void {
		super.onClear();
		demoBuilder = null;
		garden = null;
		grabScene = null;
		panel = null;
		sparks = null;
		status = null;
		events = null;
		installButton = null;
		sliders.resize(0);
		refreshers.resize(0);
		sparkList.resize(0);
		eventLines.resize(0);
	}
}
