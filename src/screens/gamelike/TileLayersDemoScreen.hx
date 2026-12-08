package screens.gamelike;

import bh.ui.UIElement;
import bh.ui.*;
import bh.ui.UIMultiAnimButton.UIStandardMultiAnimButton;
import bh.base.MacroUtils;

/**
 * Cells placed by a map's layers, from demos/gamelike/tile-layers.manim: rules off the terrain,
 * cells flipped and turned in a legend, a fence on the corners between cells, layers scrolled at
 * their own speed. Each map has two brushes: paint grass or water and the rules place their cells
 * again; place a log either way; put a fence post on the nearest corner or take it away; scroll the
 * view and watch the clouds and their shadows move at half the speed.
 */
class TileLayersDemoScreen extends TileMapDemoBase {
	static inline var SCROLL_SPEED = 60.0;

	var mapButtons:Array<Null<UIStandardMultiAnimButton>> = [];
	var brushAButton:Null<UIStandardMultiAnimButton>;
	var brushBButton:Null<UIStandardMultiAnimButton>;
	var resetButton:Null<UIStandardMultiAnimButton>;
	var brushA:Bool = true;
	var scrolling:Bool = false;
	var scrollDir:Float = 1;

	override public function load():Void {
		setupDemo("Tile Layers", "Cells placed by rules, flipped and turned, fences on corners, and layers that scroll at their own speed");

		builder = screenManager.buildFromResourceName("demos/gamelike/tile-layers.manim", false);
		buttonsBuilder = screenManager.buildFromResourceName("buttons.manim", false);
		maps = [
			{name: "rules", scale: 2, notes: "layer plants { seed: 3  rule { on: water beside: grass chance: 45% cell: reeds } ... }: reeds at the shore, lilies on open water, rocks, trees and flowers on grass. Paint grass or water: the rules place their cells again near the change. The sign is in the rows: rules never cover it."},
			{name: "turns", scale: 3, notes: "\"q\": trackBend rot90, \"<\": arrow flipX, \"L\": log rot90 in a layer's legend: one frame drawn every way. Place a log either way; objectAt(...).turn reads the words back."},
			{name: "fences", scale: 3, notes: "layer fences { on: corners ... } with cell fence { autotile: fence16 }: the rows are the corners between cells, each post joined to its neighbours along the cells' edges by a connect16 autotile. Click near a corner to put a post there or take it away."},
			{name: "parallax", scale: 2, notes: "layer shadows { offset: 6, 14  parallax: 0.5, 1 } and layer clouds { draw: top  parallax: 0.5, 1 }: moved by (1 - 0.5) times the view's top-left, so they scroll at half the ground's speed. cull(x, y, w, h) gives the view."},
		];

		var ui = MacroUtils.macroBuildWithParameters(builder, "tileLayersDemo", [], [
			rulesBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Rules"),
			turnsBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Turns"),
			fencesBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Fences"),
			parallaxBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Parallax"),
			brushABtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Grass"),
			brushBBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Water"),
			resetBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Reset"),
		]);
		demoResult = ui.builderResults;
		mapButtons = [ui.rulesBtn, ui.turnsBtn, ui.fencesBtn, ui.parallaxBtn];
		brushAButton = ui.brushABtn;
		brushBButton = ui.brushBBtn;
		resetButton = ui.resetBtn;
		addBuilderResult(demoResult);

		final containerEl = demoResult.getSingleItemByName("mapContainer");
		if (containerEl == null)
			return;
		mapContainer = containerEl.object.toh2dObject();
		selectMap(0);
	}

	function selectMap(index:Int):Void {
		scrolling = false;
		brushA = true;
		showMap(index);
		final names = switch maps[index].name {
			case "rules": ["Grass", "Water"];
			case "turns": ["Log", "Log rot90"];
			case "fences": ["Post", "Clear"];
			default: ["Scroll", "Stop"];
		};
		if (brushAButton != null) brushAButton.setText(names[0]);
		if (brushBButton != null) brushBButton.setText(names[1]);
		updateSelection();
	}

	override function paintCell(cx:Int, cy:Int, px:Float, py:Float):Void {
		switch maps[current].name {
			case "rules":
				map.setTerrain(cx, cy, brushA ? "." : "~");
			case "turns":
				if (map.objectAt("things", cx, cy) == null)
					map.setCell("things", cx, cy, brushA ? "l" : "L");
			case "fences":
				// the corner nearest the click: the rows of a layer on corners are the corners
				final kx = Math.round(px / map.tileSize);
				final ky = Math.round(py / map.tileSize);
				map.setCornerCell("fences", kx, ky, brushA ? "+" : " ");
			default:
		}
	}

	override function describeCell(cx:Int, cy:Int, parts:Array<String>):Void {
		final layer = switch maps[current].name {
			case "rules": "plants";
			case "turns": "things";
			case "parallax": "ground";
			default: null;
		};
		if (layer != null) {
			final obj = map.objectAt(layer, cx, cy);
			if (obj != null)
				parts.push('$layer: ${obj.name}${obj.turn != "" ? " " + obj.turn : ""} at ${obj.anchorX}, ${obj.anchorY}');
			else {
				final cell = map.cellAt(layer, cx, cy);
				if (cell != null)
					parts.push('$layer: $cell');
			}
		}
		if (maps[current].name == "fences") {
			final post = map.cornerCellAt("fences", cx, cy);
			parts.push('post on the corner at its top left: ${post == null ? "none" : post}');
		}
	}

	override public function update(dt:Float):Void {
		super.update(dt);
		if (!scrolling || map == null)
			return;
		final maxX = map.width * map.tileSize - TileMapDemoBase.AREA_W / scaleOf();
		viewX += SCROLL_SPEED * dt * scrollDir;
		if (viewX >= maxX) {
			viewX = maxX;
			scrollDir = -1;
		} else if (viewX <= 0) {
			viewX = 0;
			scrollDir = 1;
		}
		applyView();
		setText("statusText", 'parallax: view at x ${Std.int(viewX)}: the ground moved ${Std.int(viewX)} px, the clouds ${Std.int(viewX * 0.5)}');
	}

	function updateSelection():Void {
		for (i => b in mapButtons)
			if (b != null)
				b.getObject().alpha = i == current ? 1.0 : 0.4;
		if (brushAButton != null) brushAButton.getObject().alpha = brushA ? 1.0 : 0.4;
		if (brushBButton != null) brushBButton.getObject().alpha = brushA ? 0.4 : 1.0;
	}

	override public function onScreenEvent(event:UIScreenEvent, source:Null<UIElement>):Void {
		switch event {
			case UIClick:
				for (i => b in mapButtons)
					if (source == b)
						selectMap(i);
				if (source == brushAButton) {
					brushA = true;
					if (maps[current].name == "parallax")
						scrolling = true;
					updateSelection();
				} else if (source == brushBButton) {
					brushA = false;
					scrolling = false;
					updateSelection();
				} else if (source == resetButton)
					selectMap(current);
			default:
		}
	}

	override public function onClear():Void {
		super.onClear();
		mapButtons = [];
		brushAButton = null;
		brushBButton = null;
		resetButton = null;
		scrolling = false;
	}
}
