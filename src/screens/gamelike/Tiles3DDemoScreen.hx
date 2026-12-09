package screens.gamelike;

import bh.ui.UIElement;
import bh.ui.*;
import bh.ui.UIMultiAnimButton.UIStandardMultiAnimButton;
import bh.multianim.MultiAnimBuilder;
import bh.base.MacroUtils;
import bh.base.TileMap;
import Model3D;

/** A layer of the maps of a category: its name, whether it is on corners, its legend. **/
typedef T3Layer = {name:String, corners:Bool, legend:String};

/** A case: its rows, a layer's rows under its name in `layers`. **/
typedef T3Case = {label:String, levels:Array<String>, terrain:Array<String>, layers:Dynamic};

typedef T3Category = {
	id:String,
	title:String,
	about:String,
	tilesets:String,
	legend:String,
	?levelsLegend:String,
	layers:Array<T3Layer>,
	roads:Bool,
	/** The cells round each case taken from the cases beside it in the check (square grid): not shown. **/
	?margin:Int,
	cases:Array<T3Case>
};

/** A grid as exported: its tileset (`.manim` under public/assets) and its categories. **/
typedef T3Grid = {id:String, title:String, tileset:String, categories:Array<T3Category>};

typedef T3Bundle = {source:String, grids:Array<T3Grid>};

/** Where a map stands in the picture its 3D is drawn in, and the picture's size. **/
typedef T3Frame = {ox:Float, oy:Float, w:Int, h:Int};

private enum Tiles3DMode {
	Browse;
	Gallery;
	Tour;
}

/**
 * Every case of hx-multianim's tile map check (test/tile3d), drawn with the tiles it captured from
 * 3D renders: the tilesets in demos/gamelike/tile3d/<grid>.manim, the cases in tile3d/cases.json,
 * both written by `test.bat 3d export`. A case's map is built from its rows; beside it the 3D of the
 * map as it stands (the check's own model, `SquareCheck.model` / `GridCheck.model`, compiled from
 * ../hx-multianim/test/tile3d) and the pixels where they differ.
 *
 * Browse goes case by case, Gallery shows a page of a category, Tour visits the categories in a
 * random order, a few of each one's cases. With Morph on the map is changed into the next case of
 * its category by its setters a cell at a time (only the chunks a change touches are drawn again),
 * and the 3D follows; a change of levels into a ramp, cut, bridge or canopy is built anew instead.
 */
@:access(SquareCheck)
@:access(GridCheck)
class Tiles3DDemoScreen extends DemoScreenBase {
	static inline var AREA_W = 1180;
	static inline var AREA_H = 455;
	static inline var PANEL_GAP = 16;
	static inline var LABEL_H = 20;

	/** Seconds a case stays in view on the tour once it is drawn. **/
	static inline var TOUR_PAUSE = 1.6;

	/** The cases the tour shows of a category. **/
	static inline var TOUR_CASES = 6;

	/** How long a morph takes at most, in seconds; and how often the 3D is drawn again during it. **/
	static inline var MORPH_TIME = 0.9;

	static inline var MORPH_3D_EVERY = 0.2;

	static inline var GALLERY_BOX = 108;
	static inline var GALLERY_GAP = 6;

	/** Where the cases are, from the page (not embedded: a sizeable file). **/
	static inline var CASES_PATH = "assets/demos/gamelike/tile3d/cases.json";

	/** The cases, read once a session. **/
	static var bundle:Null<T3Bundle>;

	var builder:Null<MultiAnimBuilder>;
	var buttonsBuilder:Null<MultiAnimBuilder>;
	var demoResult:Null<BuilderResult>;
	var mapContainer:Null<h2d.Object>;

	var gridPrevButton:Null<UIStandardMultiAnimButton>;
	var gridNextButton:Null<UIStandardMultiAnimButton>;
	var catPrevButton:Null<UIStandardMultiAnimButton>;
	var catNextButton:Null<UIStandardMultiAnimButton>;
	var casePrevButton:Null<UIStandardMultiAnimButton>;
	var caseNextButton:Null<UIStandardMultiAnimButton>;
	var browseButton:Null<UIStandardMultiAnimButton>;
	var galleryButton:Null<UIStandardMultiAnimButton>;
	var tourButton:Null<UIStandardMultiAnimButton>;
	var morphButton:Null<UIStandardMultiAnimButton>;
	var threeDButton:Null<UIStandardMultiAnimButton>;

	var gridIndex = 0;
	var catIndex = 0;
	var caseIndex = 0;
	var mode:Tiles3DMode = Browse;
	var morph = true;
	var show3D = true;

	/** Each grid's tileset text (no version line), and a builder of each category's every case. **/
	var tilesetTexts:Map<String, String> = [];

	var categoryBuilders:Map<String, MultiAnimBuilder> = [];
	var setups:Null<Array<GridCheck.Setup>>;

	// ---- what is in view ----
	var content:Null<h2d.Object>;
	var map:Null<TileMap>;
	var mapHolder:Null<h2d.Object>;
	/** What of the map is shown: its frame (on the square grid, the case without its ring). **/
	var mapClip:Null<h2d.Mask>;
	var hitArea:Null<h2d.Interactive>;
	var threeDBitmap:Null<h2d.Bitmap>;
	var diffBitmap:Null<h2d.Bitmap>;
	var diffLabel:Null<h2d.Text>;
	var panelScale = 1.0;

	/** The rows the map holds (once a morph is done: its target's). **/
	var shown:Null<T3Case>;

	// ---- a morph under way ----
	var ops:Array<Void->Void> = [];
	var opsDone = 0;
	var opsPerSecond = 1.0;
	var opsDue = 0.0;
	var since3D = 0.0;

	// ---- the tour ----
	var tourOrder:Array<{g:Int, c:Int}> = [];
	var tourPos = 0;
	var tourCases:Array<Int> = [];
	var tourCasePos = 0;
	var tourWait = 0.0;

	override public function load():Void {
		setupDemo("Tiles from 3D",
			"Every case of the tile map check, drawn with the tiles it captured from 3D renders of the same solids, beside the 3D and the pixels that differ");

		builder = screenManager.buildFromResourceName("demos/gamelike/tiles-3d.manim", false);
		buttonsBuilder = screenManager.buildFromResourceName("buttons.manim", false);

		var ui = MacroUtils.macroBuildWithParameters(builder, "tiles3dDemo", [], [
			gridPrevBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "< Grid"),
			gridNextBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Grid >"),
			catPrevBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "< Category"),
			catNextBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Category >"),
			casePrevBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "< Case"),
			caseNextBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Case >"),
			browseBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Browse"),
			galleryBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Gallery"),
			tourBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Tour"),
			morphBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "Morph: on"),
			threeDBtn => addButtonWithSingleBuilder(buttonsBuilder, "main", "3D: on"),
		]);
		demoResult = ui.builderResults;
		gridPrevButton = ui.gridPrevBtn;
		gridNextButton = ui.gridNextBtn;
		catPrevButton = ui.catPrevBtn;
		catNextButton = ui.catNextBtn;
		casePrevButton = ui.casePrevBtn;
		caseNextButton = ui.caseNextBtn;
		browseButton = ui.browseBtn;
		galleryButton = ui.galleryBtn;
		tourButton = ui.tourBtn;
		morphButton = ui.morphBtn;
		threeDButton = ui.threeDBtn;
		addBuilderResult(demoResult);

		final containerEl = demoResult.getSingleItemByName("mapContainer");
		if (containerEl == null)
			return;
		mapContainer = containerEl.object.toh2dObject();

		if (bundle == null)
			bundle = readBundle();
		if (bundle == null || bundle.grids.length == 0) {
			setText("titleText", "No cases found at " + CASES_PATH);
			setText("notesText", "Run `test.bat 3d` and then `test.bat 3d export` in hx-multianim: it writes the captured atlases to res/tile3d and the tilesets and cases to public/assets/demos/gamelike/tile3d.");
			return;
		}
		setText("sourceText", "Captured by hx-multianim's 3D tile check: " + bundle.source);
		updateButtons();
		showCurrent(true);
	}

	// ======================= the cases =======================

	static function readBundle():Null<T3Bundle> {
		#if js
		try {
			final loader:Dynamic = js.Lib.global.FileLoader;
			if (loader == null)
				return null;
			final data:js.lib.ArrayBuffer = loader.load(CASES_PATH);
			if (data == null || data.byteLength == 0)
				return null;
			return haxe.Json.parse(haxe.io.Bytes.ofData(data).toString());
		} catch (e:Dynamic) {
			trace("Tiles from 3D: could not read " + CASES_PATH + ": " + e);
			return null;
		}
		#else
		return null;
		#end
	}

	function grid():T3Grid
		return bundle.grids[gridIndex];

	function category():T3Category
		return grid().categories[catIndex];

	function tilesetText(g:T3Grid):String {
		var text = tilesetTexts.get(g.id);
		if (text == null) {
			text = screenManager.loader.loadHXDResource(g.tileset).entry.getText();
			// the version line is the file's: the source made of it says it once
			final first = text.indexOf("\n");
			if (StringTools.startsWith(text, "version:") && first >= 0)
				text = text.substr(first + 1);
			tilesetTexts.set(g.id, text);
		}
		return text;
	}

	/** A case's map, as the check writes one. **/
	static function mapText(name:String, cat:T3Category, c:T3Case):String {
		final q = (rows:Array<String>) -> [for (r in rows) '"' + r + '"'].join(", ");
		final b = new StringBuf();
		b.add("#" + name + " tilemap {\n    tileset: " + cat.tilesets + "\n    size: " + c.levels[0].length + ", " + c.levels.length + "\n");
		b.add("    legend { " + cat.legend + " }\n");
		b.add("    terrain: [" + q(c.terrain) + "]\n");
		if (cat.levelsLegend != null)
			b.add("    levels {\n        legend { " + cat.levelsLegend + " }\n        rows: [" + q(c.levels) + "]\n    }\n");
		else
			b.add("    levels: [" + q(c.levels) + "]\n");
		for (l in cat.layers) {
			final rows:Array<String> = Reflect.field(c.layers, l.name);
			b.add("    layer " + l.name + " {\n" + (l.corners ? "        on: corners\n" : "") + "        legend { " + l.legend + " }\n        rows: [" + q(rows)
				+ "]\n    }\n");
		}
		b.add("}\n");
		return b.toString();
	}

	/** One builder for a category: its grid's tileset and a map `c<i>` for each of its cases. **/
	function categoryBuilder():MultiAnimBuilder {
		final g = grid(), cat = category();
		final key = g.id + "/" + cat.id;
		var b = categoryBuilders.get(key);
		if (b == null) {
			final text = new StringBuf();
			text.add("version: 1.0\n");
			text.add(tilesetText(g));
			for (i in 0...cat.cases.length)
				text.add(mapText("c" + i, cat, cat.cases[i]));
			b = MultiAnimBuilder.load(byte.ByteData.ofString(text.toString()), screenManager.loader, "tile3d-" + g.id + "-" + cat.id + ".manim");
			categoryBuilders.set(key, b);
		}
		return b;
	}

	function setupOf(id:String):GridCheck.Setup {
		if (setups == null)
			setups = GridCheck.setups().concat(GridCheck.moreSetups());
		for (s in setups)
			if (s.id == id)
				return s;
		throw "no grid setup " + id;
	}

	/**
		Where the map stands in its 3D's picture: the check's frame; on the square grid the case's own
		cells, its ring (`margin`) outside the picture.
	**/
	function frameOf(m:TileMap):T3Frame {
		final g = grid();
		if (g.id == "square") {
			final r = category().margin ?? 0, t = m.tileSize;
			return {ox: -r * t, oy: -r * t, w: (m.width - 2 * r) * t, h: (m.height - 2 * r) * t};
		}
		return GridCheck.frameOf(setupOf(g.id), m);
	}

	/** The 3D of the map as it stands, as the check draws it. **/
	function render3D(m:TileMap, fr:T3Frame):hxd.Pixels {
		final g = grid();
		final view = new View(false, 1);
		if (g.id == "square") {
			// the whole map's solids (the ring's stand in front of the case too), seen where the case is
			view.ox = -fr.ox;
			view.oy = -fr.oy;
			return Raster.render(SquareCheck.model(m, 0, 0, m.width, m.height, 1, category().roads), view, fr.w, fr.h).toPixels();
		}
		return Raster.render(GridCheck.model(setupOf(g.id), m, fr, true), view, fr.w, fr.h).toPixels();
	}

	/**
		The map as the engine draws it, a pixel a pixel, in the frame: taken out of the screen into a
		scene of its own for the capture (as the check draws it), then put back where it was.
	**/
	function capture(m:TileMap, fr:T3Frame):hxd.Pixels {
		final parent = m.parent;
		final x = m.x, y = m.y, sx = m.scaleX, sy = m.scaleY;
		final scene = new h2d.Scene();
		final holder = new h2d.Object(scene);
		holder.addChild(m);
		m.x = fr.ox;
		m.y = fr.oy;
		m.setScale(1);
		m.cullNone();
		// a new scene counts its frames from 0: a map synced at that frame elsewhere would be skipped
		@:privateAccess m.lastFrame = -1;
		scene.syncOnly(0);
		final tex = new h3d.mat.Texture(fr.w, fr.h, [Target]);
		tex.clear(0, 0);
		holder.drawTo(tex);
		final px = tex.capturePixels();
		tex.dispose();
		px.convert(BGRA);
		if (parent != null)
			parent.addChild(m);
		m.x = x;
		m.y = y;
		m.scaleX = sx;
		m.scaleY = sy;
		@:privateAccess m.lastFrame = -1;
		scene.dispose();
		return px;
	}

	// ======================= what is shown =======================

	function showCurrent(rebuild:Bool):Void {
		if (bundle == null)
			return;
		updateStatus();
		switch mode {
			case Gallery:
				showGallery();
			case Browse | Tour:
				if (!rebuild && morph && tryMorph())
					return;
				buildCase();
		}
	}

	function clearContent():Void {
		ops = [];
		if (content != null)
			disposeBitmaps();
		if (content != null)
			content.remove();
		content = null;
		map = null;
		mapHolder = null;
		mapClip = null;
		hitArea = null;
		shown = null;
	}

	function disposeBitmaps():Void {
		for (b in [threeDBitmap, diffBitmap])
			if (b != null && b.tile != null)
				b.tile.dispose();
		threeDBitmap = null;
		diffBitmap = null;
		diffLabel = null;
	}

	function panelWidth():Float
		return show3D ? (AREA_W - 2 * PANEL_GAP) / 3 : AREA_W;

	/** A scale that fits a picture in a box: whole when it grows, as it is when it shrinks. **/
	static function fit(w:Float, h:Float, boxW:Float, boxH:Float):Float {
		final s = Math.min(boxW / w, boxH / h);
		return s >= 1 ? Math.floor(s) : s;
	}

	function label(parent:h2d.Object, text:String, x:Float):h2d.Text {
		final t = new h2d.Text(bh.base.FontManager.getFontByName("exo2_light_14"), parent);
		t.text = text;
		t.textColor = 0x9AB8C0;
		t.x = x;
		return t;
	}

	/** The case built afresh: the map, and beside it the 3D and the differences. **/
	function buildCase():Void {
		clearContent();
		if (mapContainer == null)
			return;
		final cat = category();
		if (caseIndex >= cat.cases.length)
			caseIndex = 0;
		final c = cat.cases[caseIndex];
		content = new h2d.Object(mapContainer);
		try {
			map = categoryBuilder().buildTilemap("c" + caseIndex);
		} catch (e:Dynamic) {
			setText("cellText", "Could not build this case: " + e);
			return;
		}
		shown = c;
		map.cullNone();
		final fr = frameOf(map);
		final pw = panelWidth(), ph = AREA_H - LABEL_H;
		panelScale = fit(fr.w, fr.h, pw, ph);

		final engine = new h2d.Object(content);
		label(engine, "The engine, with the captured tiles", 0);
		mapClip = new h2d.Mask(1, 1, engine);
		mapClip.y = LABEL_H;
		mapHolder = new h2d.Object(mapClip);
		mapHolder.setScale(panelScale);
		mapHolder.addChild(map);
		place(fr);

		final hit = new h2d.Interactive(pw, ph, engine);
		hitArea = hit;
		hit.y = LABEL_H;
		hit.enableRightButton = true;
		hit.onMove = e -> describeAt(e);
		hit.onOut = _ -> setText("cellText", "Move over the map to read a cell; click raises it, right click lowers it");
		hit.onPush = e -> {
			if (e.button == 0 || e.button == 1)
				changeLevelAt(e, e.button == 0);
		};

		if (show3D) {
			label(engine.parent, "The 3D of the same map", pw + PANEL_GAP);
			diffLabel = label(engine.parent, "", 2 * (pw + PANEL_GAP));
		}
		setText("titleText", c.label);
		setText("cellText", "Move over the map to read a cell; click raises it, right click lowers it");
		refresh3D();
		arrived();
	}

	/** The map where its frame puts it, clipped to the frame. **/
	function place(fr:T3Frame):Void {
		if (map == null)
			return;
		map.x = fr.ox;
		map.y = fr.oy;
		if (mapClip != null) {
			mapClip.width = Math.ceil(fr.w * panelScale);
			mapClip.height = Math.ceil(fr.h * panelScale);
		}
	}

	/** The 3D and the differences drawn again from the map as it stands. **/
	function refresh3D():Void {
		since3D = 0;
		if (map == null || content == null)
			return;
		final fr = frameOf(map);
		place(fr);
		if (!show3D)
			return;
		final engine = capture(map, fr);
		final solid = render3D(map, fr);
		// compared where the tiles draw, as the check compares
		final diff = hxd.Pixels.alloc(fr.w, fr.h, BGRA);
		var drawn = 0, bad = 0;
		for (y in 0...fr.h)
			for (x in 0...fr.w) {
				final a = engine.getPixel(x, y);
				final b = solid.getPixel(x, y);
				if ((a >>> 24) == 0) {
					diff.setPixel(x, y, 0);
					continue;
				}
				drawn++;
				if (a != b) {
					bad++;
					diff.setPixel(x, y, 0xFFFF00FF);
				} else {
					final l = Std.int((((b >> 16) & 255) * 3 + ((b >> 8) & 255) * 6 + (b & 255)) / 10 * 0.4);
					diff.setPixel(x, y, 0xFF000000 | (l << 16) | (l << 8) | l);
				}
			}
		for (b in [threeDBitmap, diffBitmap])
			if (b != null) {
				b.tile.dispose();
				b.remove();
			}
		final pw = panelWidth();
		threeDBitmap = new h2d.Bitmap(h2d.Tile.fromPixels(solid), content);
		diffBitmap = new h2d.Bitmap(h2d.Tile.fromPixels(diff), content);
		for (i => b in [threeDBitmap, diffBitmap]) {
			b.x = (i + 1) * (pw + PANEL_GAP);
			b.y = LABEL_H;
			b.setScale(panelScale);
		}
		if (diffLabel != null) {
			final pct = drawn == 0 ? 100.0 : Math.floor(10000.0 * (drawn - bad) / drawn) / 100;
			diffLabel.text = bad == 0 ? "No pixel differs from the 3D" : "Differences: " + bad + " px (" + pct + "% of the drawn pixels the same)";
		}
	}

	/** A case is in view: the tour waits a while on it. **/
	function arrived():Void {
		tourWait = TOUR_PAUSE;
	}

	function showGallery():Void {
		clearContent();
		if (mapContainer == null)
			return;
		final cat = category();
		final cols = Std.int((AREA_W + GALLERY_GAP) / (GALLERY_BOX + GALLERY_GAP));
		final rows = Std.int((AREA_H + GALLERY_GAP) / (GALLERY_BOX + GALLERY_GAP));
		final perPage = cols * rows;
		final first = Std.int(caseIndex / perPage) * perPage;
		content = new h2d.Object(mapContainer);
		final b = categoryBuilder();
		for (k in 0...perPage) {
			final i = first + k;
			if (i >= cat.cases.length)
				break;
			final box = new h2d.Object(content);
			box.x = (k % cols) * (GALLERY_BOX + GALLERY_GAP);
			box.y = Std.int(k / cols) * (GALLERY_BOX + GALLERY_GAP);
			final bg = new h2d.Bitmap(h2d.Tile.fromColor(0x22262C, GALLERY_BOX, GALLERY_BOX), box);
			bg.alpha = 1;
			try {
				final m = b.buildTilemap("c" + i);
				m.cullNone();
				final fr = frameOf(m);
				final s = fit(fr.w, fr.h, GALLERY_BOX - 4, GALLERY_BOX - 4);
				final clip = new h2d.Mask(Math.ceil(fr.w * s), Math.ceil(fr.h * s), box);
				clip.x = Math.round((GALLERY_BOX - fr.w * s) / 2);
				clip.y = Math.round((GALLERY_BOX - fr.h * s) / 2);
				final holder = new h2d.Object(clip);
				holder.setScale(s);
				holder.addChild(m);
				m.x = fr.ox;
				m.y = fr.oy;
			} catch (e:Dynamic) {
				label(box, "error", 4);
			}
			final hit = new h2d.Interactive(GALLERY_BOX, GALLERY_BOX, box);
			final c = cat.cases[i];
			hit.onOver = _ -> setText("cellText", "Case " + (i + 1) + ": " + c.label + " (click to open it)");
			hit.onClick = _ -> {
				caseIndex = i;
				setMode(Browse);
			};
		}
		final last = Std.int(Math.min(first + perPage, cat.cases.length));
		setText("titleText", "Cases " + (first + 1) + " to " + last + " of " + cat.cases.length + " (< Case and Case > turn the page)");
		setText("cellText", "Move over a case to read its label; click it to open it");
	}

	// ======================= morphing =======================

	/**
		The map changed into the current case by its setters, a cell at a time: the levels (digits only:
		a ramp, a cut, a bridge or a canopy marked in the levels is built anew), the terrain, then each
		layer, its cells taken off first, as the check's changes do (`MapEdits`). False when the case is
		of another size or cannot be reached so.
	**/
	function tryMorph():Bool {
		final from = shown, m = map;
		if (from == null || m == null || content == null)
			return false;
		final cat = category();
		if (caseIndex >= cat.cases.length)
			return false;
		final to = cat.cases[caseIndex];
		if (to == from)
			return true;
		if (to.levels.length != from.levels.length || to.levels[0].length != from.levels[0].length || m.height != to.levels.length)
			return false;
		final list:Array<Void->Void> = [];
		final places:Array<Void->Void> = [];
		for (l in cat.layers) {
			final a:Array<String> = Reflect.field(from.layers, l.name), b:Array<String> = Reflect.field(to.layers, l.name);
			if (a == null || b == null)
				return false;
			final name = l.name;
			for (y in 0...b.length)
				for (x in 0...b[y].length) {
					final p = a[y].charAt(x), n = b[y].charAt(x);
					if (p == n)
						continue;
					if (p != " ")
						list.push(l.corners ? () -> m.setCornerCell(name, x, y, " ") : () -> m.setCell(name, x, y, " "));
					if (n != " ")
						places.push(l.corners ? () -> m.setCornerCell(name, x, y, n) : () -> m.setCell(name, x, y, n));
				}
		}
		for (y in 0...to.levels.length)
			for (x in 0...to.levels[y].length) {
				final p = from.levels[y].charAt(x), n = to.levels[y].charAt(x);
				if (p == n)
					continue;
				if (!MapEdits.isDigit(p) || !MapEdits.isDigit(n))
					return false;
				final level = Std.parseInt(n);
				list.push(() -> m.setLevel(x, y, level));
			}
		for (y in 0...to.terrain.length)
			for (x in 0...to.terrain[y].length) {
				final n = to.terrain[y].charAt(x);
				if (from.terrain[y].charAt(x) != n)
					list.push(() -> m.setTerrain(x, y, n));
			}
		ops = list.concat(places);
		opsDone = 0;
		opsDue = 0;
		opsPerSecond = Math.max(12, ops.length / MORPH_TIME);
		shown = to;
		setText("titleText", to.label + "  (morphing: " + ops.length + " changes by the setters)");
		if (ops.length == 0)
			finishMorph();
		return true;
	}

	function stepMorph(dt:Float):Void {
		opsDue += dt * opsPerSecond;
		while (opsDue >= 1 && opsDone < ops.length) {
			opsDue -= 1;
			try {
				ops[opsDone++]();
			} catch (e:Dynamic) {
				// a step the map refuses on the way (an object over one not yet taken off): built anew
				trace("Tiles from 3D: morph step refused (" + e + "), building the case anew");
				ops = [];
				buildCase();
				return;
			}
		}
		since3D += dt;
		if (opsDone >= ops.length)
			finishMorph();
		else if (since3D >= MORPH_3D_EVERY)
			refresh3D();
	}

	function finishMorph():Void {
		ops = [];
		if (shown != null)
			setText("titleText", shown.label);
		refresh3D();
		arrived();
	}

	// ======================= the cell under the mouse =======================

	function cellAt(e:hxd.Event):Null<h2d.col.IPoint> {
		final m = map, area = hitArea;
		if (m == null || area == null)
			return null;
		// the event's point is in the hit area's space: taken into the map's own
		final p = area.localToGlobal(new h2d.col.Point(e.relX, e.relY));
		m.globalToLocal(p);
		final c = m.toCell(p.x, p.y);
		// a cell of the ring round a square case is not shown
		final r = grid().id == "square" ? (category().margin ?? 0) : 0;
		return c.x >= r && c.y >= r && c.x < m.width - r && c.y < m.height - r ? c : null;
	}

	function describeAt(e:hxd.Event):Void {
		final m = map;
		final c = cellAt(e);
		if (m == null || c == null) {
			setText("cellText", "Move over the map to read a cell; click raises it, right click lowers it");
			return;
		}
		final parts = ["cell " + c.x + ", " + c.y, "terrain: " + m.terrainAt(c.x, c.y), "level: " + m.levelAt(c.x, c.y)];
		final overlays = m.overlaysAt(c.x, c.y);
		if (overlays.length > 0)
			parts.push("over it: " + overlays.join(", "));
		if (m.sideAt(c.x, c.y) > 0)
			parts.push("a side dropping " + m.sideAt(c.x, c.y));
		final ramp = m.rampAt(c.x, c.y);
		if (ramp != null)
			parts.push("ramp " + ramp.name);
		final cut = m.cutAt(c.x, c.y);
		if (cut != null)
			parts.push("cut " + cut.name + " " + cut.corner);
		final bridge = m.bridgeAt(c.x, c.y);
		if (bridge != null)
			parts.push("bridge " + bridge.name);
		for (l in category().layers)
			if (!l.corners) {
				final cell = m.cellAt(l.name, c.x, c.y);
				if (cell != null)
					parts.push(l.name + ": " + cell);
			}
		setText("cellText", parts.join("   |   "));
	}

	function changeLevelAt(e:hxd.Event, raising:Bool):Void {
		final m = map;
		final c = cellAt(e);
		if (m == null || c == null || ops.length > 0)
			return;
		final level = m.levelAt(c.x, c.y);
		final next = raising ? (level < 3 ? level + 1 : level) : (level > 0 ? level - 1 : 0);
		if (next == level)
			return;
		try {
			m.setLevel(c.x, c.y, next);
		} catch (err:Dynamic) {
			setText("cellText", "Refused: " + err);
			return;
		}
		// the map no longer holds the case's rows: the next case is built anew
		shown = null;
		refresh3D();
		describeAt(e);
	}

	// ======================= moving around =======================

	function setMode(next:Tiles3DMode):Void {
		final was = mode;
		mode = next;
		if (next == Tour && was != Tour)
			startTour();
		else
			showCurrent(was == Gallery || next == Gallery);
		updateButtons();
	}

	function stepGrid(d:Int):Void {
		gridIndex = (gridIndex + d + bundle.grids.length) % bundle.grids.length;
		catIndex = 0;
		caseIndex = 0;
		showCurrent(true);
	}

	function stepCategory(d:Int):Void {
		final n = grid().categories.length;
		catIndex = (catIndex + d + n) % n;
		caseIndex = 0;
		showCurrent(true);
	}

	function stepCase(d:Int):Void {
		final n = category().cases.length;
		if (mode == Gallery) {
			final cols = Std.int((AREA_W + GALLERY_GAP) / (GALLERY_BOX + GALLERY_GAP));
			final perPage = cols * Std.int((AREA_H + GALLERY_GAP) / (GALLERY_BOX + GALLERY_GAP));
			final pages = Std.int((n + perPage - 1) / perPage);
			final page = (Std.int(caseIndex / perPage) + d + pages) % pages;
			caseIndex = page * perPage;
		} else
			caseIndex = (caseIndex + d + n) % n;
		showCurrent(false);
	}

	static function shuffled<T>(a:Array<T>):Array<T> {
		final out = a.copy();
		var i = out.length;
		while (i > 1) {
			final j = Std.random(i);
			i--;
			final t = out[i];
			out[i] = out[j];
			out[j] = t;
		}
		return out;
	}

	/** Every category of every grid in a random order; a few random cases of each. **/
	function startTour():Void {
		tourOrder = shuffled([for (g in 0...bundle.grids.length) for (c in 0...bundle.grids[g].categories.length) {g: g, c: c}]);
		tourPos = -1;
		nextTourCategory();
	}

	function nextTourCategory():Void {
		tourPos++;
		if (tourPos >= tourOrder.length) {
			startTour();
			return;
		}
		gridIndex = tourOrder[tourPos].g;
		catIndex = tourOrder[tourPos].c;
		final n = category().cases.length;
		tourCases = shuffled([for (i in 0...n) i]).slice(0, TOUR_CASES);
		tourCasePos = 0;
		caseIndex = tourCases[0];
		showCurrent(true);
	}

	function nextTourCase():Void {
		tourCasePos++;
		if (tourCasePos >= tourCases.length) {
			nextTourCategory();
			return;
		}
		caseIndex = tourCases[tourCasePos];
		showCurrent(false);
	}

	override public function update(dt:Float):Void {
		super.update(dt);
		if (ops.length > 0) {
			stepMorph(dt);
			return;
		}
		if (mode == Tour) {
			tourWait -= dt;
			if (tourWait <= 0)
				nextTourCase();
		}
	}

	// ======================= the controls =======================

	function updateStatus():Void {
		if (bundle == null)
			return;
		final g = grid(), cat = category();
		setText("statusText", g.title + "   |   " + cat.title + "   |   case " + (caseIndex + 1) + " of " + cat.cases.length
			+ (mode == Tour ? "   |   tour: category " + (tourPos + 1) + " of " + tourOrder.length : ""));
		setText("notesText", cat.about);
	}

	function updateButtons():Void {
		for (pair in [{b: browseButton, m: Browse}, {b: galleryButton, m: Gallery}, {b: tourButton, m: Tour}])
			if (pair.b != null)
				pair.b.getObject().alpha = mode == pair.m ? 1.0 : 0.45;
		if (tourButton != null)
			tourButton.setText(mode == Tour ? "Stop" : "Tour");
		if (morphButton != null)
			morphButton.setText(morph ? "Morph: on" : "Morph: off");
		if (threeDButton != null)
			threeDButton.setText(show3D ? "3D: on" : "3D: off");
	}

	override public function onScreenEvent(event:UIScreenEvent, source:Null<UIElement>):Void {
		if (bundle == null)
			return;
		switch event {
			case UIClick:
				// a step by hand ends the tour where it is
				final manual = source == gridPrevButton || source == gridNextButton || source == catPrevButton || source == catNextButton
					|| source == casePrevButton || source == caseNextButton;
				if (manual && mode == Tour) {
					mode = Browse;
					updateButtons();
				}
				if (source == gridPrevButton)
					stepGrid(-1);
				else if (source == gridNextButton)
					stepGrid(1);
				else if (source == catPrevButton)
					stepCategory(-1);
				else if (source == catNextButton)
					stepCategory(1);
				else if (source == casePrevButton)
					stepCase(-1);
				else if (source == caseNextButton)
					stepCase(1);
				else if (source == browseButton)
					setMode(Browse);
				else if (source == galleryButton)
					setMode(Gallery);
				else if (source == tourButton)
					setMode(mode == Tour ? Browse : Tour);
				else if (source == morphButton) {
					morph = !morph;
					updateButtons();
				} else if (source == threeDButton) {
					show3D = !show3D;
					updateButtons();
					if (mode != Gallery)
						showCurrent(true);
				}
			default:
		}
	}

	function setText(name:String, text:String):Void {
		if (demoResult == null)
			return;
		final updatable = demoResult.getUpdatable(name);
		if (updatable != null)
			updatable.updateText(text);
	}

	override public function onClear():Void {
		clearContent();
		super.onClear();
		builder = null;
		buttonsBuilder = null;
		demoResult = null;
		mapContainer = null;
		categoryBuilders = [];
		tilesetTexts = [];
		gridPrevButton = gridNextButton = catPrevButton = catNextButton = casePrevButton = caseNextButton = null;
		browseButton = galleryButton = tourButton = morphButton = threeDButton = null;
		mode = Browse;
	}
}
