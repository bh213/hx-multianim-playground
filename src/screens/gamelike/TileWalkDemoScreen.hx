package screens.gamelike;

import bh.ui.UIElement;
import bh.ui.*;
import bh.ui.UIMultiAnimButton.UIStandardMultiAnimButton;
import bh.base.MacroUtils;

/**
 * A map a game walks on, from demos/gamelike/tile-walk.manim. The tileset's `collide:` says what
 * stops a walker; the screen asks the map at the hero's feet before each step (`solidAt`, `levelAt`,
 * `bridgeAt`). The hero is an actor on the plateaus' level (`setActorLevel`), so it is drawn on a
 * bridge's deck; the boat has no level and passes under. Click a cell to put the hero there.
 */
class TileWalkDemoScreen extends TileMapDemoBase {
	static inline var HERO_SPEED = 60.0;
	static inline var BOAT_SPEED = 24.0;
	/** Half the hero's width at its feet, and the depth of the box they stand on: its points must all be free for a step. **/
	static inline var FEET = 4.0;
	static inline var HERO_LEVEL = 1;

	var collisionButton:Null<UIStandardMultiAnimButton>;
	var resetButton:Null<UIStandardMultiAnimButton>;
	var hero:Null<h2d.Object>;
	var boat:Null<h2d.Object>;
	var boatTop:Float = 0;
	var boatBottom:Float = 0;
	var boatDir:Float = 1;
	var overlay:Null<h2d.Graphics>;
	var showCollision:Bool = false;

	override public function load():Void {
		setupDemo("Tile Walk", "A hero walks the map: collide: in the tileset, solidAt and bridgeAt in the game, a boat passing under the bridges");

		builder = screenManager.buildFromResourceName("demos/gamelike/tile-walk.manim", false);
		buttonsBuilder = screenManager.buildFromResourceName("buttons.manim", false);
		maps = [
			{name: "land", scale: 2, notes: "terrain water { collide: full }, rise 1 { collide: full }, bridge planks { collide: none }: collisionAt(cx, cy, level) gives a bridge's shape to a walker as high as its deck and the ground's to one below it (the boat). solidAt(x, y, level) asks a point, the fence posts on the corners included (each fence16 piece its own poly: the post and its rails); the hero asks six points of the box its feet stand on before every step."},
		];

		var ui = MacroUtils.macroBuildWithParameters(builder, "tileWalkDemo", [], [
			collisionBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Collision"),
			resetBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Reset"),
		]);
		demoResult = ui.builderResults;
		collisionButton = ui.collisionBtn;
		resetButton = ui.resetBtn;
		addBuilderResult(demoResult);

		final containerEl = demoResult.getSingleItemByName("mapContainer");
		if (containerEl == null)
			return;
		mapContainer = containerEl.object.toh2dObject();
		showMap(0);
		updateSelection();
	}

	override function onMapBuilt():Void {
		if (map == null)
			return;
		// the hero: a figure whose origin is its feet, the point the map sorts it by
		final h = new h2d.Object();
		final body = new h2d.Bitmap(h2d.Tile.fromColor(0x3070E0, 8, 12), h);
		body.setPosition(-4, -12);
		final head = new h2d.Bitmap(h2d.Tile.fromColor(0xF0C890, 6, 5), h);
		head.setPosition(-3, -16);
		final spawn = map.mark("spawn");
		final at = spawn == null ? map.centerOf(4, 4) : map.centerOf(spawn.x, spawn.y);
		h.setPosition(at.x, at.y + map.tileSize / 2 - 1);
		map.addActor(h);
		map.setActorLevel(h, HERO_LEVEL);
		hero = h;

		// the boat: no level, so a bridge over it hides it. A rowboat low enough for the stone
		// bridge's arches (about 12 px high, 11 wide at the water): it is drawn in front of the
		// bridge until its keel passes under, so anything taller would cross the stonework.
		final b = new h2d.Object();
		final hull = new h2d.Bitmap(h2d.Tile.fromColor(0x8A5A2A, 8, 4), b);
		hull.setPosition(-4, -4);
		final rower = new h2d.Bitmap(h2d.Tile.fromColor(0xC03030, 3, 3), b);
		rower.setPosition(-2, -7);
		final head = new h2d.Bitmap(h2d.Tile.fromColor(0xF0C890, 3, 2), b);
		head.setPosition(-2, -9);
		final top = map.mark("boatTop");
		final bottom = map.mark("boatBottom");
		final p0 = top == null ? map.centerOf(12, 0) : map.centerOf(top.x, top.y);
		final p1 = bottom == null ? map.centerOf(12, 10) : map.centerOf(bottom.x, bottom.y);
		boatTop = p0.y;
		boatBottom = p1.y;
		boatDir = 1;
		b.setPosition(p0.x, p0.y);
		map.addActor(b);
		boat = b;

		overlay = new h2d.Graphics(map);
		drawCollision();
	}

	/** What stops a walker on the hero's level, red over the map: each cell's shape, then each fence post's with its rails. **/
	function drawCollision():Void {
		final g = overlay;
		if (g == null || map == null)
			return;
		g.clear();
		g.visible = showCollision;
		if (!showCollision)
			return;
		for (cy in 0...map.height)
			for (cx in 0...map.width)
				fillShape(g, map.collisionAt(cx, cy, HERO_LEVEL));
		for (y in 0...map.height + 1)
			for (x in 0...map.width + 1)
				fillShape(g, map.collisionAtCorner(x, y));
	}

	/** A shape's outline (map pixels), filled. **/
	static function fillShape(g:h2d.Graphics, c:Null<bh.base.TileMap.TilemapCollision>):Void {
		if (c == null || c.points.length < 6)
			return;
		g.beginFill(0xFF3030, 0.45);
		g.moveTo(c.points[0], c.points[1]);
		var i = 2;
		while (i < c.points.length) {
			g.lineTo(c.points[i], c.points[i + 1]);
			i += 2;
		}
		g.lineTo(c.points[0], c.points[1]);
		g.endFill();
	}

	/** Whether the hero's feet may stand at a point: on its level, and nothing solid there for it. **/
	function canStandAt(x:Float, y:Float):Bool {
		if (map == null)
			return false;
		// the feet are a small box: its bottom corners and middle, and the same a few pixels up
		for (dy in [0.0, -FEET])
			for (dx in [-FEET, 0.0, FEET]) {
				final c = map.toCell(x + dx, y + dy);
				if (!map.inside(c.x, c.y))
					return false;
				final bridge = map.bridgeAt(c.x, c.y);
				final level = bridge != null ? bridge.deck : map.levelAt(c.x, c.y);
				if (level != HERO_LEVEL || map.solidAt(x + dx, y + dy, HERO_LEVEL))
					return false;
			}
		return true;
	}

	override function paintCell(cx:Int, cy:Int, px:Float, py:Float):Void {
		final h = hero;
		if (h == null || map == null)
			return;
		final c = map.centerOf(cx, cy);
		if (canStandAt(c.x, c.y))
			h.setPosition(c.x, c.y);
		else
			setText("statusText", 'The hero cannot stand on cell $cx, $cy');
	}

	override function describeCell(cx:Int, cy:Int, parts:Array<String>):Void {
		final bridge = map.bridgeAt(cx, cy);
		if (bridge != null)
			parts.push('bridge ${bridge.name} (${bridge.runs}), deck at level ${bridge.deck}');
		final mine = map.collisionAt(cx, cy, HERO_LEVEL);
		final below = map.collisionAt(cx, cy, 0);
		parts.push('collides at level 1: ${mine == null ? "no" : mine.shape}, at level 0: ${below == null ? "no" : below.shape}');
		final post = map.collisionAtCorner(cx, cy);
		if (post != null)
			parts.push('a fence post on its top-left corner (${post.from})');
	}

	override public function update(dt:Float):Void {
		super.update(dt);
		if (map == null)
			return;
		final b = boat;
		if (b != null) {
			b.y += BOAT_SPEED * dt * boatDir;
			if (b.y >= boatBottom) {
				b.y = boatBottom;
				boatDir = -1;
			} else if (b.y <= boatTop) {
				b.y = boatTop;
				boatDir = 1;
			}
		}
		final h = hero;
		if (h == null)
			return;
		var dx = 0.0;
		var dy = 0.0;
		if (hxd.Key.isDown(hxd.Key.LEFT) || hxd.Key.isDown(hxd.Key.A)) dx -= 1;
		if (hxd.Key.isDown(hxd.Key.RIGHT) || hxd.Key.isDown(hxd.Key.D)) dx += 1;
		if (hxd.Key.isDown(hxd.Key.UP) || hxd.Key.isDown(hxd.Key.W)) dy -= 1;
		if (hxd.Key.isDown(hxd.Key.DOWN) || hxd.Key.isDown(hxd.Key.S)) dy += 1;
		if (dx == 0 && dy == 0)
			return;
		final step = HERO_SPEED * dt;
		// each axis on its own, so the hero slides along a wall instead of stopping at it
		if (dx != 0 && canStandAt(h.x + dx * step, h.y))
			h.x += dx * step;
		if (dy != 0 && canStandAt(h.x, h.y + dy * step))
			h.y += dy * step;
		final c = map.toCell(h.x, h.y);
		final bridge = map.bridgeAt(c.x, c.y);
		setText("statusText", 'hero at cell ${c.x}, ${c.y}' + (bridge != null ? ', on bridge ${bridge.name} over level ${bridge.ground}' : ', level ${map.levelAt(c.x, c.y)}'));
	}

	function updateSelection():Void {
		if (collisionButton != null) collisionButton.getObject().alpha = showCollision ? 1.0 : 0.5;
	}

	override public function onScreenEvent(event:UIScreenEvent, source:Null<UIElement>):Void {
		switch event {
			case UIClick:
				if (source == collisionButton) {
					showCollision = !showCollision;
					drawCollision();
					updateSelection();
				} else if (source == resetButton)
					buildMap();
			default:
		}
	}

	override public function onClear():Void {
		super.onClear();
		collisionButton = null;
		resetButton = null;
		hero = null;
		boat = null;
		overlay = null;
	}
}
