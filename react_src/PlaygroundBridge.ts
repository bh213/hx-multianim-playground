import { ScreenInfo, CategoryInfo, CodeFile } from './types';
import vinePointSource from '../src/screens/advanced/VinePoint.hx?raw';
import extensionsScreenSource from '../src/screens/advanced/ExtensionsDemoScreen.hx?raw';
import { getFileContent, fileExists } from './fileLoader';

export const CATEGORIES: CategoryInfo[] = [
    {
        name: 'Advanced Features',
        screens: [
            { name: 'featureShowcase', displayName: 'Feature Showcase', category: 'Advanced Features', manimFile: 'demos/advanced/feature-showcase.manim' },
            { name: 'incremental', displayName: 'Incremental', category: 'Advanced Features', manimFile: 'demos/advanced/incremental.manim' },
            { name: 'interactives', displayName: 'Interactives', category: 'Advanced Features', manimFile: 'demos/advanced/interactives.manim' },
            { name: 'conditionals', displayName: 'Conditionals', category: 'Advanced Features', manimFile: 'demos/advanced/conditionals.manim' },
            { name: 'expressions', displayName: 'Expressions', category: 'Advanced Features', manimFile: 'demos/advanced/expressions.manim' },
            { name: 'settings', displayName: 'Settings', category: 'Advanced Features', manimFile: 'demos/advanced/settings.manim' },
            { name: 'macroPerformance', displayName: 'Macro Performance', category: 'Advanced Features', manimFile: 'demos/advanced/macro-performance.manim' },
            { name: 'loadoutRuntime', displayName: 'Loadout Lab (runtime)', category: 'Advanced Features', manimFile: 'demos/advanced/loadout-lab.manim' },
            { name: 'loadoutCodegen', displayName: 'Loadout Lab (codegen)', category: 'Advanced Features', manimFile: 'demos/advanced/loadout-lab.manim' },
            { name: 'extensions', displayName: 'Integration Points', category: 'Advanced Features', manimFile: 'demos/advanced/extensions.manim',
                codeFiles: [{ name: 'VinePoint.hx', content: vinePointSource }, { name: 'ExtensionsDemoScreen.hx', content: extensionsScreenSource }] },
        ]
    },
    {
        name: 'UI Components',
        screens: [
            { name: 'buttons', displayName: 'Buttons', category: 'UI Components', manimFile: 'demos/ui/buttons-demo.manim' },
            { name: 'checkboxes', displayName: 'Checkboxes', category: 'UI Components', manimFile: 'demos/ui/checkboxes-demo.manim' },
            { name: 'sliders', displayName: 'Sliders', category: 'UI Components', manimFile: 'demos/ui/sliders.manim' },
            { name: 'dropdowns', displayName: 'Dropdowns', category: 'UI Components', manimFile: 'demos/ui/dropdowns.manim' },
            { name: 'scrollableList', displayName: 'Scrollable List', category: 'UI Components', manimFile: 'demos/ui/scrollable-list.manim' },
            { name: 'radio', displayName: 'Radio Buttons', category: 'UI Components', manimFile: 'demos/ui/radios-demo.manim' },
            { name: 'progressBar', displayName: 'Progress Bars', category: 'UI Components', manimFile: 'demos/ui/progress-bar.manim' },
            { name: 'cursors', displayName: 'Cursors', category: 'UI Components', manimFile: 'demos/ui/cursors.manim' },
            { name: 'draggable', displayName: 'Draggable', category: 'UI Components', manimFile: 'demos/ui/draggable.manim' },
            { name: 'dialogs', displayName: 'Dialogs', category: 'UI Components', manimFile: 'demos/ui/dialogs.manim' },
            { name: 'tabs', displayName: 'Tabs', category: 'UI Components', manimFile: 'demos/ui/tabs-demo.manim' },
            { name: 'textInput', displayName: 'Text Input', category: 'UI Components', manimFile: 'demos/ui/textinput-demo.manim' },
            { name: 'tooltipsPanels', displayName: 'Tooltips & Panels', category: 'UI Components', manimFile: 'demos/ui/tooltips-panels.manim' },
        ]
    },
    {
        name: 'Layout & Composition',
        screens: [
            { name: 'staticRefs', displayName: 'Static Refs', category: 'Layout & Composition', manimFile: 'demos/layout/static-refs.manim' },
            { name: 'dynamicRefs', displayName: 'Dynamic Refs', category: 'Layout & Composition', manimFile: 'demos/layout/dynamic-refs.manim' },
            { name: 'flowLayout', displayName: 'Flow Layout', category: 'Layout & Composition', manimFile: 'demos/layout/flow-layout.manim' },
            { name: 'repeatable', displayName: 'Repeatable', category: 'Layout & Composition', manimFile: 'demos/layout/repeatable.manim' },
            { name: 'slots', displayName: 'Slots', category: 'Layout & Composition', manimFile: 'demos/layout/slots.manim' },
            { name: 'comboStates', displayName: 'Combo States', category: 'Layout & Composition', manimFile: 'demos/layout/combo-states.manim' },
        ]
    },
    {
        name: 'Graphics & Rendering',
        screens: [
            { name: 'bitmapsAtlas', displayName: 'Bitmaps & Atlas', category: 'Graphics & Rendering', manimFile: 'demos/graphics/bitmaps-atlas.manim' },
            { name: 'ninepatch', displayName: 'Ninepatch', category: 'Graphics & Rendering', manimFile: 'demos/graphics/ninepatch.manim' },
            { name: 'textFonts', displayName: 'Text & Fonts', category: 'Graphics & Rendering', manimFile: 'demos/graphics/text-fonts.manim' },
            { name: 'textCentring', displayName: 'Text Centring', category: 'Graphics & Rendering', manimFile: 'demos/graphics/text-centring.manim' },
            { name: 'richText', displayName: 'Rich Text', category: 'Graphics & Rendering', manimFile: 'demos/graphics/rich-text.manim' },
            { name: 'richTextAutofit', displayName: 'Rich Text AutoFit', category: 'Graphics & Rendering', manimFile: 'demos/graphics/rich-text-autofit.manim' },
            { name: 'pixelsGraphics', displayName: 'Pixels & Graphics', category: 'Graphics & Rendering', manimFile: 'demos/graphics/pixels-graphics.manim' },
        ]
    },
    {
        name: 'Animation & Effects',
        screens: [
            { name: 'stateAnim', displayName: 'State Animations', category: 'Animation & Effects', manimFile: 'demos/animation/state-anim.manim' },
            { name: 'animLayers', displayName: 'Layers in .anim', category: 'Animation & Effects', manimFile: 'demos/animation/anim-layers.manim' },
            { name: 'particles', displayName: 'Particles', category: 'Animation & Effects', manimFile: 'demos/animation/particles-basics.manim' },
            { name: 'paths', displayName: 'Paths', category: 'Animation & Effects', manimFile: 'demos/animation/paths.manim' },
            { name: 'curves', displayName: 'Curves', category: 'Animation & Effects', manimFile: 'demos/animation/curves.manim' },
            { name: 'animPath', displayName: 'Anim Paths', category: 'Animation & Effects', manimFile: 'demos/animation/anim-path.manim' },
            { name: 'filters', displayName: 'Filters', category: 'Animation & Effects', manimFile: 'demos/animation/filters.manim' },
            { name: 'floatingText', displayName: 'Floating Text', category: 'Animation & Effects', manimFile: 'demos/animation/floating-text.manim' },
            { name: 'screenShake', displayName: 'Screen Shake', category: 'Animation & Effects', manimFile: 'demos/animation/screen-shake.manim' },
            { name: 'transitions', displayName: 'Transitions', category: 'Animation & Effects', manimFile: 'demos/animation/transitions.manim' },
        ]
    },
    {
        name: 'Game-Like Demos',
        screens: [
            { name: 'inventory', displayName: 'Inventory Grid', category: 'Game-Like Demos', manimFile: 'demos/gamelike/inventory.manim' },
            { name: 'characterSheet', displayName: 'Character Sheet', category: 'Game-Like Demos', manimFile: 'demos/gamelike/character-sheet.manim' },
            { name: 'autotile', displayName: 'Autotile Lab', category: 'Game-Like Demos', manimFile: 'demos/gamelike/autotile.manim' },
            { name: 'tilemap', displayName: 'Tile Map', category: 'Game-Like Demos', manimFile: 'demos/gamelike/tilemap.manim' },
            { name: 'tilemapFill', displayName: 'Tile Fill', category: 'Game-Like Demos', manimFile: 'demos/gamelike/tilemap-fill.manim' },
            { name: 'tilemapGrids', displayName: 'Iso & Hex Maps', category: 'Game-Like Demos', manimFile: 'demos/gamelike/tilemap-grids.manim' },
            { name: 'tileHeights', displayName: 'Tile Heights', category: 'Game-Like Demos', manimFile: 'demos/gamelike/tile-heights.manim' },
            { name: 'tileLayers', displayName: 'Tile Layers', category: 'Game-Like Demos', manimFile: 'demos/gamelike/tile-layers.manim' },
            { name: 'tileWalk', displayName: 'Tile Walk', category: 'Game-Like Demos', manimFile: 'demos/gamelike/tile-walk.manim' },
            { name: 'tiles3d', displayName: 'Tiles from 3D', category: 'Game-Like Demos', manimFile: 'demos/gamelike/tiles-3d.manim' },
            { name: 'battleHud', displayName: 'Battle HUD', category: 'Game-Like Demos', manimFile: 'demos/gamelike/battle-hud.manim' },
            { name: 'skillTree', displayName: 'Skill Tree', category: 'Game-Like Demos', manimFile: 'demos/gamelike/skill-tree.manim' },
            { name: 'dialogue', displayName: 'Dialogue Box', category: 'Game-Like Demos', manimFile: 'demos/gamelike/dialogue.manim' },
            { name: 'statusEffects', displayName: 'Status Effects', category: 'Game-Like Demos', manimFile: 'demos/gamelike/status-effects.manim' },
            { name: 'cards', displayName: 'Cards', category: 'Game-Like Demos', manimFile: 'demos/gamelike/cards-demo.manim' },
            { name: 'gridComponent', displayName: 'Grid Component', category: 'Game-Like Demos', manimFile: 'demos/gamelike/grid-demo.manim' },
            { name: 'projectList', displayName: 'Project List', category: 'Game-Like Demos', manimFile: 'demos/gamelike/project-list.manim' },
            { name: 'sound', displayName: 'Sound', category: 'Game-Like Demos', manimFile: 'demos/gamelike/sound.manim' },
        ]
    }
];

export class PlaygroundBridge {
    public mainApp: any = null;
    public currentScreen: string | null = null;

    constructor() {
        this.setupFileLoader();
        this.waitForMainApp();
    }

    private setupFileLoader(): void {
        const baseUrl = window.location?.href || '';
        window.FileLoader = {
            baseUrl,
            resolveUrl: (url: string) => {
                if (url.startsWith('http') || url.startsWith('//') || url.startsWith('file://')) return url;
                try { return new URL(url, baseUrl).href; } catch { return baseUrl + url; }
            },
            load: (url: string) => this.loadFile(url),
            stringToArrayBuffer: this.stringToArrayBuffer
        };
    }

    private waitForMainApp(): void {
        const instance = window.PlaygroundMain?.instance;
        // Check screenManager to ensure init() has completed
        if (instance && instance.screenManager) {
            this.mainApp = instance;
            // Apply pending screen from URL hash that arrived before Haxe was ready
            if (this.currentScreen && this.currentScreen !== 'nav') {
                this.switchScreen(this.currentScreen);
            }
        } else {
            setTimeout(() => this.waitForMainApp(), 100);
        }
    }

    private stringToArrayBuffer(str: string): ArrayBuffer {
        return new TextEncoder().encode(str).buffer;
    }

    private loadFile(url: string): ArrayBuffer {
        const content = this.findFileContent(url);
        if (content) return this.stringToArrayBuffer(content);
        // Fallback: synchronous HTTP. The engine reads bytes (an atlas, a PNG, a sound), and a
        // synchronous request cannot ask for an arraybuffer, so the response is read as a binary
        // string (one character a byte, x-user-defined) and the bytes taken from its char codes.
        // Re-encoding the text as UTF-8 would break every byte over 127.
        const xhr = new XMLHttpRequest();
        xhr.open('GET', url, false);
        xhr.overrideMimeType('text/plain; charset=x-user-defined');
        xhr.send();
        if (xhr.status === 200) return this.binaryStringToArrayBuffer(xhr.responseText);
        return new ArrayBuffer(0);
    }

    private binaryStringToArrayBuffer(s: string): ArrayBuffer {
        const bytes = new Uint8Array(s.length);
        for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i) & 0xff;
        return bytes.buffer;
    }

    private findFileContent(url: string): string | null {
        const clean = url.split('?')[0].split('#')[0];
        // Try exact match (e.g., "demos/ui/buttons.manim")
        let content = getFileContent(clean);
        if (content) return content;
        // Try path after '/assets/' (e.g., "http://localhost:3000/assets/demos/ui/buttons.manim")
        const assetsIdx = clean.indexOf('/assets/');
        if (assetsIdx >= 0) {
            content = getFileContent(clean.substring(assetsIdx + '/assets/'.length));
            if (content) return content;
        }
        // Try just the basename (e.g., "std.manim")
        const parts = clean.split('/');
        const basename = parts[parts.length - 1];
        if (basename) {
            content = getFileContent(basename);
            if (content) return content;
        }
        return null;
    }

    public switchScreen(screenName: string): any {
        this.currentScreen = screenName;
        if (window.PlaygroundMain?.instance) {
            try {
                // Use lightweight navigateTo for slide transitions;
                // reload() is only needed when .manim files change.
                window.PlaygroundMain.instance.navigateTo(screenName);
                return { success: true, error: null, file: null, line: null, col: null };
            } catch (error) {
                console.error('Failed to switch screen:', error);
                return null;
            }
        }
        return null;
    }

    public getSourceForScreen(screenName: string): string | null {
        for (const cat of CATEGORIES) {
            const screen = cat.screens.find(s => s.name === screenName);
            if (screen) {
                return getFileContent(screen.manimFile);
            }
        }
        return null;
    }

    public getCodeFilesForScreen(screenName: string): CodeFile[] {
        for (const cat of CATEGORIES) {
            const screen = cat.screens.find(s => s.name === screenName);
            if (screen) return screen.codeFiles ?? [];
        }
        return [];
    }

    public dispose(): void {
        if (this.mainApp && typeof this.mainApp.dispose === 'function') {
            this.mainApp.dispose();
        }
    }
}
