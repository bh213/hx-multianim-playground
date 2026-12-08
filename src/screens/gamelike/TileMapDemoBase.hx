package screens.gamelike;

import bh.multianim.MultiAnimBuilder;
import bh.base.TileMap;

/** One map a tile demo shows: its name in the .manim, the scale it is drawn at, what it is for. **/
typedef TileDemoMap = {
	var name:String;
	var scale:Int;
	var notes:String;
}

/**
 * What the tile map demos share: one of several maps of a .manim built in Haxe under
 * `#mapContainer` (so it can be changed), clipped to the area, painted with the left button, and
 * the cell under the mouse read back into `#cellText`. A subclass says the maps, what a stroke does
 * (`paintCell`) and what more to say of a cell (`describeCell`).
 */
class TileMapDemoBase extends DemoScreenBase {
	static inline var AREA_W = 840;
	static inline var AREA_H = 480;

	var builder:Null<MultiAnimBuilder>;
	var buttonsBuilder:Null<MultiAnimBuilder>;
	var demoResult:Null<BuilderResult>;
	var maps:Array<TileDemoMap> = [];
	var current:Int = 0;

	var map:Null<TileMap>;
	var mapContainer:Null<h2d.Object>;
	var mapClip:Null<h2d.Mask>;
	var mapInteractive:Null<h2d.Interactive>;
	var isPainting:Bool = false;
	/** The cell a stroke last changed, so a drag changes each cell once. **/
	var lastX:Int = -1;
	var lastY:Int = -1;
	/** The view's top-left in map pixels: what `cull` is given, and what parallax layers scroll by. **/
	var viewX:Float = 0;
	var viewY:Float = 0;

	function scaleOf():Int {
		return maps[current].scale;
	}

	function showMap(index:Int):Void {
		current = index;
		buildMap();
	}

	function buildMap():Void {
		if (builder == null || mapContainer == null)
			return;
		if (mapClip != null)
			mapClip.remove();
		if (mapInteractive != null)
			mapInteractive.remove();
		final def = maps[current];
		final scale = scaleOf();
		map = builder.buildTilemap(def.name);
		map.setScale(scale);
		mapClip = new h2d.Mask(AREA_W, AREA_H, mapContainer);
		mapClip.addChild(map);
		viewX = 0;
		viewY = 0;
		applyView();
		onMapBuilt();

		mapInteractive = new h2d.Interactive(AREA_W, AREA_H, mapContainer);
		mapInteractive.onPush = function(e:hxd.Event) {
			if (e.button == 0) {
				isPainting = true;
				lastX = lastY = -1;
				strokeAt(e.relX, e.relY);
			}
		};
		mapInteractive.onRelease = function(_) isPainting = false;
		mapInteractive.onOut = function(_) isPainting = false;
		mapInteractive.onMove = function(e:hxd.Event) {
			describeAt(e.relX, e.relY);
			if (isPainting)
				strokeAt(e.relX, e.relY);
		};
		setText("notesText", def.notes);
		updateStatus();
	}

	/** Moves the map so the view's top-left is at (viewX, viewY), and tells it what is in view. **/
	function applyView():Void {
		if (map == null)
			return;
		final scale = scaleOf();
		map.setPosition(-viewX * scale, -viewY * scale);
		map.cull(viewX, viewY, AREA_W / scale, AREA_H / scale);
	}

	function onMapBuilt():Void {}

	/** Map pixels of a point of the area. **/
	function mapX(relX:Float):Float {
		return relX / scaleOf() + viewX;
	}

	function mapY(relY:Float):Float {
		return relY / scaleOf() + viewY;
	}

	function strokeAt(relX:Float, relY:Float):Void {
		if (map == null)
			return;
		final c = map.toCell(mapX(relX), mapY(relY));
		if (!map.inside(c.x, c.y) || (c.x == lastX && c.y == lastY))
			return;
		lastX = c.x;
		lastY = c.y;
		try {
			paintCell(c.x, c.y, mapX(relX), mapY(relY));
		} catch (e:Dynamic) {
			setText("cellText", 'Refused: $e');
			return;
		}
		describeAt(relX, relY);
	}

	function paintCell(cx:Int, cy:Int, px:Float, py:Float):Void {}

	/** What the map says of the cell under the mouse. **/
	function describeAt(relX:Float, relY:Float):Void {
		if (map == null)
			return;
		final c = map.toCell(mapX(relX), mapY(relY));
		if (!map.inside(c.x, c.y)) {
			setText("cellText", "Move over the map to read a cell");
			return;
		}
		final parts = ['cell ${c.x}, ${c.y}'];
		final terrain = map.terrainAt(c.x, c.y);
		parts.push('terrain: ${terrain == null ? "none" : terrain}');
		parts.push('level: ${map.levelAt(c.x, c.y)}');
		describeCell(c.x, c.y, parts);
		final meta = map.metadataAt(c.x, c.y);
		final keys = [for (k in meta.keys()) k];
		keys.sort(Reflect.compare);
		for (k in keys)
			parts.push('$k = ${meta.getStringOrDefault(k, "")}');
		setText("cellText", parts.join("   |   "));
	}

	function describeCell(cx:Int, cy:Int, parts:Array<String>):Void {}

	function updateStatus():Void {
		if (map == null)
			return;
		setText("statusText", '${maps[current].name}: ${map.width} x ${map.height} cells of ${map.tileSize}px, drawn at ${scaleOf()}x');
	}

	function setText(name:String, text:String):Void {
		if (demoResult == null)
			return;
		final updatable = demoResult.getUpdatable(name);
		if (updatable != null)
			updatable.updateText(text);
	}

	override public function onClear():Void {
		super.onClear();
		map = null;
		mapContainer = null;
		mapClip = null;
		mapInteractive = null;
		builder = null;
		buttonsBuilder = null;
		demoResult = null;
		isPainting = false;
	}
}
