package screens.gamelike;

import bh.ui.UIElement;
import bh.ui.*;
import bh.ui.UIMultiAnimButton.UIStandardMultiAnimButton;
import bh.multianim.MultiAnimBuilder;
import bh.base.MacroUtils;
import bh.base.Autotile;

/** One autotile of demos/gamelike/autotile.manim the grid can be drawn with. **/
private typedef LabFormat = {
	var autotile:String;
	var title:String;
	var notes:String;
	/** The autotile's own tile size: its TileGroup is scaled so a tile covers one cell. **/
	var tileSize:Int;
}

/**
 * The autotile format lab: paint dirt onto grass and draw the same grid with each format of
 * demos/gamelike/autotile.manim (corner, blob47, cross, connect16). Labels write each tile's index
 * over it; the cell (or, for corner, the grid corner) under the mouse says how its index is made,
 * with the engine's own `bh.base.Autotile` functions. Grid value DIRT = terrain, GRASS = background.
 */
class AutotileDemoScreen extends DemoScreenBase {
	static inline var GRID_W = 26;
	static inline var GRID_H = 18;
	static inline var TILE_SIZE = 8;
	static inline var SCALE = 3;
	static inline var CELL = TILE_SIZE * SCALE;
	static inline var DIRT = 1;
	static inline var GRASS = 0;

	static final FORMATS:Array<LabFormat> = [
		{
			autotile: "dirtCorner",
			title: "corner (16 tiles)",
			tileSize: 8,
			notes: "One tile per grid corner, offset by half a tile. Its index is which of the 4 cells around the corner are dirt: NW 1 + NE 2 + SW 4 + SE 8. The 15-tile dirt patch alone is a complete corner set: every shape renders, diagonal touches connect."
		},
		{
			autotile: "dirtBlob47",
			title: "blob47 (47 tiles)",
			tileSize: 8,
			notes: "One tile per cell from its 8 neighbours, a diagonal counting only beside both its sides: 47 shapes. The tileset's larger dirt collection has 35 of them (single blob, strip caps, 1-wide paths, junctions); the rest take the closest. Diagonal-only touches do not connect."
		},
		{
			autotile: "dirtCross",
			title: "cross (13 tiles)",
			tileSize: 8,
			notes: "One tile per cell from its 8 neighbours, but only 13 pieces: 4 edges, the centre, 4 outer and 4 inner corners - the dirt patch alone. A lone cell, a 1-wide strip or two missing diagonals has no piece and takes the closest: paint thin lines to see it break."
		},
		{
			autotile: "road",
			title: "connect16 (16 tiles)",
			tileSize: 64,
			notes: "One tile per cell from its 4 sides: N 1 + E 2 + S 4 + W 8, a line that joins its neighbours (a road, a rail, a pipe). 0 the lone piece, 1/2/4/8 the ends, 5 and 10 the straights, the corners, the junctions, 15 the crossing. Diagonals never count."
		},
	];

	static final CROSS_NAMES = ["N edge", "W edge", "centre", "E edge", "S edge", "NW outer corner", "NE outer corner", "SW outer corner",
		"SE outer corner", "inner NE corner", "inner NW corner", "inner SE corner", "inner SW corner"];

	var builder:Null<MultiAnimBuilder>;
	var buttonsBuilder:Null<MultiAnimBuilder>;
	var demoResult:Null<BuilderResult>;
	var randomizeButton:Null<UIStandardMultiAnimButton>;
	var clearButton:Null<UIStandardMultiAnimButton>;
	var dirtButton:Null<UIStandardMultiAnimButton>;
	var grassButton:Null<UIStandardMultiAnimButton>;
	var formatButtons:Array<Null<UIStandardMultiAnimButton>> = [];
	var labelsButton:Null<UIStandardMultiAnimButton>;

	var grid:Array<Array<Int>>;
	var tileGroup:Null<h2d.TileGroup>;
	var labels:Null<h2d.Object>;
	var mapClip:Null<h2d.Mask>;
	var mapInteractive:Null<h2d.Interactive>;
	var isPainting:Bool = false;
	var brush:Int = DIRT;
	var format:Int = 0;
	var showLabels:Bool = false;
	var hoverX:Float = -1;
	var hoverY:Float = -1;

	override public function load():Void {
		setupDemo("Autotile Lab", "Paint terrain and see each autotile format pick its tiles: corner, blob47, cross, connect16");

		builder = screenManager.buildFromResourceName("demos/gamelike/autotile.manim", false);
		buttonsBuilder = screenManager.buildFromResourceName("buttons.manim", false);

		var ui = MacroUtils.macroBuildWithParameters(builder, "autotileDemo", [], [
			randomizeBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Randomize"),
			clearBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Clear"),
			dirtBtn => addButtonWithSingleBuilder(buttonsBuilder, "color", null),
			grassBtn => addButtonWithSingleBuilder(buttonsBuilder, "color", null),
			cornerBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Corner"),
			blob47Btn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Blob47"),
			crossBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Cross"),
			roadBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Roads"),
			labelsBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Labels"),
		]);
		demoResult = ui.builderResults;
		randomizeButton = ui.randomizeBtn;
		clearButton = ui.clearBtn;
		dirtButton = ui.dirtBtn;
		grassButton = ui.grassBtn;
		formatButtons = [ui.cornerBtn, ui.blob47Btn, ui.crossBtn, ui.roadBtn];
		labelsButton = ui.labelsBtn;
		addBuilderResult(demoResult);

		final mapContainerEl = demoResult.getSingleItemByName("mapContainer");
		if (mapContainerEl == null)
			return;
		final mapContainer = mapContainerEl.object.toh2dObject();
		final mapW = GRID_W * CELL;
		final mapH = GRID_H * CELL;

		// The corner format draws half a tile past the grid edge; clip it to the map
		mapClip = new h2d.Mask(mapW, mapH, mapContainer);

		// Interactive overlay for painting (screen-space size accounts for tile scale)
		mapInteractive = new h2d.Interactive(mapW, mapH, mapContainer);
		mapInteractive.onPush = function(e:hxd.Event) {
			if (e.button == 0) {
				isPainting = true;
				paintAt(e.relX, e.relY);
			}
		};
		mapInteractive.onRelease = function(_) {
			isPainting = false;
		};
		mapInteractive.onMove = function(e:hxd.Event) {
			hoverX = e.relX;
			hoverY = e.relY;
			if (isPainting)
				paintAt(e.relX, e.relY);
			updateReadout();
		};
		mapInteractive.onOut = function(_) {
			isPainting = false;
			hoverX = hoverY = -1;
			updateReadout();
		};

		// Start with a random map so every format has shapes to show
		grid = [for (_ in 0...GRID_H) [for (_ in 0...GRID_W) GRASS]];
		randomize();
		showFormatNotes();
		updateSelection();
	}

	function paintAt(relX:Float, relY:Float):Void {
		final gx = Std.int(relX / CELL);
		final gy = Std.int(relY / CELL);
		if (gx >= 0 && gx < GRID_W && gy >= 0 && gy < GRID_H && grid[gy][gx] != brush) {
			grid[gy][gx] = brush;
			refresh();
		}
	}

	function refresh():Void {
		rebuildAutotile();
		rebuildLabels();
		updateStatus();
		updateReadout();
	}

	function rebuildAutotile():Void {
		if (builder == null || mapClip == null)
			return;
		if (tileGroup != null)
			tileGroup.remove();
		// Tiles are resolved once per builder, so rebuilding the whole TileGroup per edit is cheap
		final f = FORMATS[format];
		tileGroup = builder.buildAutotile(f.autotile, grid);
		tileGroup.setScale(CELL / f.tileSize);
		mapClip.addChild(tileGroup);
		if (labels != null)
			mapClip.addChild(labels); // over the tiles
	}

	/** Each tile's index over it: per cell, or per grid corner for the corner format. **/
	function rebuildLabels():Void {
		if (labels != null) {
			labels.remove();
			labels = null;
		}
		if (!showLabels || mapClip == null)
			return;
		final root = new h2d.Object(mapClip);
		labels = root;
		final font = hxd.res.DefaultFont.get();
		inline function label(text:String, cx:Float, cy:Float) {
			final t = new h2d.Text(font, root);
			t.text = text;
			t.textColor = 0xFFFFFF;
			t.dropShadow = {dx: 1, dy: 1, color: 0x000000, alpha: 0.8};
			t.setPosition(Std.int(cx - t.textWidth / 2), Std.int(cy - t.textHeight / 2));
		}
		if (FORMATS[format].autotile == "dirtCorner") {
			// a corner tile sits on the grid corner, half a cell up and left of the cell it names
			for (y in 0...GRID_H + 1)
				for (x in 0...GRID_W + 1) {
					final idx = Autotile.getCornerIndex(grid, x, y);
					if (idx != 0 && idx != 15)
						label(Std.string(idx), x * CELL, y * CELL);
				}
			return;
		}
		for (y in 0...GRID_H)
			for (x in 0...GRID_W)
				if (grid[y][x] != GRASS)
					label(Std.string(indexAt(x, y)), x * CELL + CELL / 2, y * CELL + CELL / 2);
	}

	/** The index the shown format gives a dirt cell. **/
	function indexAt(x:Int, y:Int):Int {
		return switch FORMATS[format].autotile {
			case "dirtBlob47": Autotile.getBlob47Index(Autotile.getNeighborMask8(grid, x, y));
			case "dirtCross": Autotile.getCrossIndex(Autotile.getNeighborMask8(grid, x, y));
			case "road": Autotile.getConnect16Index(grid, x, y);
			default: 0;
		};
	}

	static function directions8(mask:Int):String {
		final names = [];
		for (d in [
			{bit: Autotile.N, name: "N"}, {bit: Autotile.NE, name: "NE"}, {bit: Autotile.E, name: "E"}, {bit: Autotile.SE, name: "SE"},
			{bit: Autotile.S, name: "S"}, {bit: Autotile.SW, name: "SW"}, {bit: Autotile.W, name: "W"}, {bit: Autotile.NW, name: "NW"}
		])
			if (mask & d.bit != 0)
				names.push(d.name);
		return names.length == 0 ? "none" : names.join(" ");
	}

	static function connect16Name(idx:Int):String {
		return switch idx {
			case 0: "the lone piece";
			case 1 | 2 | 4 | 8: "an end";
			case 5: "the N-S straight";
			case 10: "the E-W straight";
			case 3 | 6 | 9 | 12: "a corner";
			case 15: "the crossing";
			default: "a T junction";
		};
	}

	/** How the tile under the mouse is picked, in the engine's own words. **/
	function updateReadout():Void {
		if (grid == null)
			return;
		if (hoverX < 0 || hoverY < 0) {
			setText("readoutText", "Move over the map.");
			return;
		}
		final autotile = FORMATS[format].autotile;
		if (autotile == "dirtCorner") {
			final kx = Math.round(hoverX / CELL);
			final ky = Math.round(hoverY / CELL);
			final idx = Autotile.getCornerIndex(grid, kx, ky);
			final parts = [];
			if (idx & Autotile.CORNER_NW != 0) parts.push("NW 1");
			if (idx & Autotile.CORNER_NE != 0) parts.push("NE 2");
			if (idx & Autotile.CORNER_SW != 0) parts.push("SW 4");
			if (idx & Autotile.CORNER_SE != 0) parts.push("SE 8");
			setText("readoutText", 'grid corner $kx, $ky (the nearest)\ndirt around it: ${parts.length == 0 ? "none" : parts.join(" + ")}\nAutotile.getCornerIndex = $idx' + (idx == 0 ? "\n(0: nothing drawn)" : ""));
			return;
		}
		final x = Std.int(hoverX / CELL);
		final y = Std.int(hoverY / CELL);
		if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H)
			return;
		if (grid[y][x] == GRASS) {
			setText("readoutText", 'cell $x, $y: grass\nno tile: a format draws dirt cells only');
			return;
		}
		switch autotile {
			case "road":
				final idx = Autotile.getConnect16Index(grid, x, y);
				final sides = [];
				if (idx & Autotile.N4 != 0) sides.push("N 1");
				if (idx & Autotile.E4 != 0) sides.push("E 2");
				if (idx & Autotile.S4 != 0) sides.push("S 4");
				if (idx & Autotile.W4 != 0) sides.push("W 8");
				setText("readoutText", 'cell $x, $y\nsides joined: ${sides.length == 0 ? "none" : sides.join(" + ")}\nAutotile.getConnect16Index = $idx: ${connect16Name(idx)}');
			case "dirtCross":
				final mask = Autotile.getNeighborMask8(grid, x, y);
				final idx = Autotile.getCrossIndex(mask);
				setText("readoutText", 'cell $x, $y\ndirt neighbours: ${directions8(mask)} (mask $mask)\nAutotile.getCrossIndex = $idx: ${CROSS_NAMES[idx]}');
			default:
				final mask = Autotile.getNeighborMask8(grid, x, y);
				final idx = Autotile.getBlob47Index(mask);
				final reduced = Autotile.getBlob47Mask(idx);
				final dropped = mask & ~reduced;
				setText("readoutText", 'cell $x, $y\ndirt neighbours: ${directions8(mask)} (mask $mask)\n'
					+ (dropped != 0 ? 'diagonals not beside both their sides drop out: ${directions8(dropped)}\n' : '')
					+ 'Autotile.getBlob47Index = $idx (mask $reduced)');
		}
	}

	/** Random blobs: noise, then a few cellular-automaton smoothing passes. */
	function randomize():Void {
		for (y in 0...GRID_H)
			for (x in 0...GRID_W)
				grid[y][x] = Std.random(100) < 48 ? DIRT : GRASS;
		for (_ in 0...4) {
			final next = [for (y in 0...GRID_H) [for (x in 0...GRID_W) countDirtAround(x, y) >= 5 ? DIRT : GRASS]];
			grid = next;
		}
		refresh();
	}

	/** Dirt cells in the 3x3 block around (x, y), including itself. */
	function countDirtAround(x:Int, y:Int):Int {
		var count = 0;
		for (dy in -1...2)
			for (dx in -1...2) {
				final nx = x + dx;
				final ny = y + dy;
				if (nx >= 0 && nx < GRID_W && ny >= 0 && ny < GRID_H && grid[ny][nx] == DIRT)
					count++;
			}
		return count;
	}

	function clearMap():Void {
		for (y in 0...GRID_H)
			for (x in 0...GRID_W)
				grid[y][x] = GRASS;
		refresh();
	}

	function setText(name:String, text:String):Void {
		if (demoResult == null)
			return;
		final updatable = demoResult.getUpdatable(name);
		if (updatable != null)
			updatable.updateText(text);
	}

	function updateStatus():Void {
		var dirtCount = 0;
		for (y in 0...GRID_H)
			for (x in 0...GRID_W)
				if (grid[y][x] == DIRT)
					dirtCount++;
		setText("statusText", 'Dirt: $dirtCount / ${GRID_W * GRID_H} cells  |  format: ${FORMATS[format].title}');
	}

	function showFormatNotes():Void {
		setText("formatTitle", FORMATS[format].title);
		setText("formatNotes", FORMATS[format].notes);
	}

	function updateSelection():Void {
		if (dirtButton != null) dirtButton.getObject().alpha = brush == DIRT ? 1.0 : 0.4;
		if (grassButton != null) grassButton.getObject().alpha = brush == GRASS ? 1.0 : 0.4;
		for (i => b in formatButtons)
			if (b != null)
				b.getObject().alpha = i == format ? 1.0 : 0.4;
		if (labelsButton != null) labelsButton.getObject().alpha = showLabels ? 1.0 : 0.4;
	}

	function setFormat(index:Int):Void {
		if (format == index)
			return;
		format = index;
		showFormatNotes();
		updateSelection();
		refresh();
	}

	override public function onScreenEvent(event:UIScreenEvent, source:Null<UIElement>):Void {
		switch event {
			case UIClick:
				if (source == randomizeButton)
					randomize();
				else if (source == clearButton)
					clearMap();
				else if (source == dirtButton) {
					brush = DIRT;
					updateSelection();
				} else if (source == grassButton) {
					brush = GRASS;
					updateSelection();
				} else if (source == labelsButton) {
					showLabels = !showLabels;
					updateSelection();
					rebuildLabels();
				} else
					for (i => b in formatButtons)
						if (source == b)
							setFormat(i);
			default:
		}
		super.onScreenEvent(event, source);
	}

	override public function onClear():Void {
		super.onClear();
		if (mapInteractive != null) {
			mapInteractive.remove();
			mapInteractive = null;
		}
		if (tileGroup != null) {
			tileGroup.remove();
			tileGroup = null;
		}
		labels = null;
		if (mapClip != null) {
			mapClip.remove();
			mapClip = null;
		}
		builder = null;
		buttonsBuilder = null;
		demoResult = null;
		randomizeButton = null;
		clearButton = null;
		dirtButton = null;
		grassButton = null;
		formatButtons = [];
		labelsButton = null;
		grid = null;
	}
}
