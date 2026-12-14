import React, { useEffect, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-haxe';
import { CodeFile } from './types';

// Register a basic manim language definition
if (!(Prism.languages as any).manim) {
  Prism.languages['manim'] = {
    comment: /\/\/.*/,
    string: /"[^"]*"/,
    keyword: /\b(version|programmable|bitmap|text|ninepatch|placeholder|staticRef|dynamicRef|slot|spacer|interactive|layers|mask|flow|repeatable|tilegroup|stateanim|point|apply|graphics|pixels|particles|import|filter|settings|curves|paths|atlas2|animatedPath|data)\b/,
    'attr-name': /\b(sheet|generated|color|file|center|left|right|grid|hex|layout|construct|emit|tiles|loop|count|maxLife|speed|speedRandom|speedRand|gravity|gravityAngle|size|sizeRandom|sizeRand|fadeIn|fadeOut|blendMode|rotationSpeed|rotSpeed|rotateAuto|autoRotate|forwardAngle|emitSync|emitDelay|delay|lifeRandom|lifeRand|bounds|colorStops|sizeCurve|velocityCurve|forceFields|relative|attachTo|spawnCurve|subEmitters|cone|box|circle|path|kill|bounce|wrap|none|dist|distRand|angle|angleSpread|deg|rad|turn|up|down|easeInQuad|easeOutQuad|easeInOutQuad|easeInCubic|easeOutCubic|easeInOutCubic|linear|attractor|repulsor|vortex|wind|turbulence|pathguide|styles|images|condenseWhite|dropShadowXY|dropShadowColor|dropShadowAlpha)\b/,
    boolean: /\b(true|false)\b/,
    number: /\b0x[0-9a-fA-F]+\b|\b\d+\.?\d*\b/,
    operator: /=>|@\(|@if|@any|@all|@else|@default|@\)|!=|>=|<=|>|</,
    punctuation: /[{}():,;]/,
    variable: /\$\w+/,
    'class-name': /#\w+/,
    tag: /@\w+/,
  };
}

interface SourceViewerProps {
  source: string | null;
  visible: boolean;
  /** Haxe files shown as tabs beside the .manim. */
  codeFiles?: CodeFile[];
}

export default function SourceViewer({ source, visible, codeFiles = [] }: SourceViewerProps) {
  const codeRef = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<number>(-1);

  // back to the .manim when the screen changes
  useEffect(() => { setTab(-1); }, [source]);

  const file = tab >= 0 ? codeFiles[tab] : undefined;
  const shown = file ? file.content : source;
  const language = file ? 'language-haxe' : 'language-manim';

  useEffect(() => {
    if (codeRef.current && shown) {
      codeRef.current.textContent = shown;
      codeRef.current.className = language;
      Prism.highlightElement(codeRef.current);
    }
  }, [shown, language]);

  if (!visible || !source) return null;

  const tabClass = (on: boolean) =>
    `px-2 py-0.5 rounded transition-colors ${on ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'}`;

  return (
    <div className="border-t border-gray-700 flex-1 min-h-0 min-w-0 flex flex-col">
      <div className="px-3 py-1.5 border-b border-gray-700 text-xs font-medium text-gray-300 flex-shrink-0 flex items-center gap-1">
        {codeFiles.length === 0 ? (
          <span>.manim Source</span>
        ) : (
          <>
            <button className={tabClass(tab < 0)} onClick={() => setTab(-1)}>.manim</button>
            {codeFiles.map((f, i) => (
              <button key={f.name} className={tabClass(tab === i)} onClick={() => setTab(i)}>{f.name}</button>
            ))}
          </>
        )}
      </div>
      <div className="flex-1 overflow-auto p-3 bg-gray-900">
        <pre className="text-xs leading-relaxed" style={{ margin: 0 }}>
          <code ref={codeRef} className={language}>
            {shown}
          </code>
        </pre>
      </div>
    </div>
  );
}
