export interface ScreenInfo {
    name: string;
    displayName: string;
    category: string;
    manimFile: string;
    /** Haxe files shown beside the .manim, as tabs of the source panel (imported with ?raw). */
    codeFiles?: CodeFile[];
}

export interface CodeFile {
    name: string;
    content: string;
}

export interface CategoryInfo {
    name: string;
    screens: ScreenInfo[];
}

export interface FileLoader {
    baseUrl: string;
    resolveUrl: (url: string) => string;
    load: (url: string) => ArrayBuffer;
    stringToArrayBuffer: (str: string) => ArrayBuffer;
}

declare global {
    interface Window {
        FileLoader: FileLoader;
        playgroundLoader: any;
        PlaygroundMain: {
            instance: any;
            defaultScreen: string;
        };
    }
}
