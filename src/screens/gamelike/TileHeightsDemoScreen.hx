package screens.gamelike;

import bh.ui.UIElement;
import bh.ui.*;
import bh.ui.UIMultiAnimButton.UIStandardMultiAnimButton;
import bh.base.MacroUtils;

/**
 * Height on the square grid, from demos/gamelike/tile-heights.manim: a side's corners, stairs
 * (ramp), corners cut on a slant (cut) and bridges, each a map of its own. Raise and lower cells
 * with `setLevel`: the edge, the sides and their corners follow; a ramp, a cut or a bridge whose
 * cell is changed becomes plain ground. The cell under the mouse says its side, ramp, cut, bridge.
 */
class TileHeightsDemoScreen extends TileMapDemoBase {
	var mapButtons:Array<Null<UIStandardMultiAnimButton>> = [];
	var raiseButton:Null<UIStandardMultiAnimButton>;
	var lowerButton:Null<UIStandardMultiAnimButton>;
	var resetButton:Null<UIStandardMultiAnimButton>;
	var raising:Bool = true;

	override public function load():Void {
		setupDemo("Tile Heights", "Levels on the square grid: a side's corners, stairs, corners cut on a slant and bridges. Raise and lower cells and watch every piece follow");

		builder = screenManager.buildFromResourceName("demos/gamelike/tile-heights.manim", false);
		buttonsBuilder = screenManager.buildFromResourceName("buttons.manim", false);
		maps = [
			{name: "corners", scale: 4, notes: "rise any { side left right outerLeft outerRight innerLeft innerRight span: 2 }: a run's ends, the wedge past an end where the ground falls away, the corner where a run stops against higher ground. Raise a cell beside the plateau: its run and corners are worked out again."},
			{name: "stairs", scale: 4, notes: "ramp stairs { piece left right single top ... } marked \"/\" in the levels' legend on the first cell below the edge: a run of them is one flight, its top step drawn on the higher cells. The edge opens over the flight."},
			{name: "cuts", scale: 2, notes: "cut slope (45 degrees, one piece a corner) and cut gentle (2:1, two pieces) marked on a plateau's corner cells: drawn in place of the edge there, faces slanted under a bottom corner. Cuts on a staircase make one slant."},
			{name: "bridges", scale: 2, notes: "bridge planks / bridge stone marked \"=\" and \"#\" on the lower cells between two plateaus of one level: the run stands at that level, drawn among the actors, under it the legs and arches. Lower a bank and the bridge falls."},
		];

		var ui = MacroUtils.macroBuildWithParameters(builder, "tileHeightsDemo", [], [
			cornersBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Corners"),
			stairsBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Stairs"),
			cutsBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Cuts"),
			bridgesBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Bridges"),
			raiseBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Raise"),
			lowerBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Lower"),
			resetBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Reset"),
		]);
		demoResult = ui.builderResults;
		mapButtons = [ui.cornersBtn, ui.stairsBtn, ui.cutsBtn, ui.bridgesBtn];
		raiseButton = ui.raiseBtn;
		lowerButton = ui.lowerBtn;
		resetButton = ui.resetBtn;
		addBuilderResult(demoResult);

		final containerEl = demoResult.getSingleItemByName("mapContainer");
		if (containerEl == null)
			return;
		mapContainer = containerEl.object.toh2dObject();
		showMap(0);
		updateSelection();
	}

	override function paintCell(cx:Int, cy:Int, px:Float, py:Float):Void {
		final level = map.levelAt(cx, cy);
		if (raising) {
			if (level < 2)
				map.setLevel(cx, cy, level + 1);
		} else if (level > 0)
			map.setLevel(cx, cy, level - 1);
	}

	override function describeCell(cx:Int, cy:Int, parts:Array<String>):Void {
		if (map.sideAt(cx, cy) > 0)
			parts.push('side of a rise of ${map.sideAt(cx, cy)}');
		final ramp = map.rampAt(cx, cy);
		if (ramp != null)
			parts.push('ramp ${ramp.name}: ${ramp.low} to ${ramp.high}');
		final cut = map.cutAt(cx, cy);
		if (cut != null)
			parts.push('cut ${cut.name}, corner ${cut.corner}');
		final bridge = map.bridgeAt(cx, cy);
		if (bridge != null)
			parts.push('bridge ${bridge.name}, deck at level ${bridge.deck}');
	}

	function updateSelection():Void {
		for (i => b in mapButtons)
			if (b != null)
				b.getObject().alpha = i == current ? 1.0 : 0.4;
		if (raiseButton != null) raiseButton.getObject().alpha = raising ? 1.0 : 0.4;
		if (lowerButton != null) lowerButton.getObject().alpha = raising ? 0.4 : 1.0;
	}

	override public function onScreenEvent(event:UIScreenEvent, source:Null<UIElement>):Void {
		switch event {
			case UIClick:
				for (i => b in mapButtons)
					if (source == b) {
						showMap(i);
						updateSelection();
					}
				if (source == raiseButton) {
					raising = true;
					updateSelection();
				} else if (source == lowerButton) {
					raising = false;
					updateSelection();
				} else if (source == resetButton)
					buildMap();
			default:
		}
	}

	override public function onClear():Void {
		super.onClear();
		mapButtons = [];
		raiseButton = null;
		lowerButton = null;
		resetButton = null;
	}
}
