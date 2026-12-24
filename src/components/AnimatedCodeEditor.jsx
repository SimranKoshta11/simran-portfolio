import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Activity, Braces, Cpu, Pause, Play, RotateCcw, Terminal } from 'lucide-react';
import { codeSnippets } from '../data/portfolio';

const KEYWORDS = new Set([
  'class', 'def', 'return', 'if', 'else', 'for', 'while', 'auto', 'const',
  'int', 'double', 'void', 'bool', 'in', 'or', 'and', 'not',
]);

const TYPES = new Set([
  'vector', 'priority_queue', 'unordered_map', 'Node', 'Graph', 'greater',
  'TrafficSignCNN', 'nn', 'ConvBlock', 'F', 'torch', 'self', 'super',
]);

const TOKEN_REGEX =
  /(\/\/.*$|#.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\()|\b[A-Za-z_]\w*\b)/gm;

const CONSOLE_OUTPUTS = {
  astar: '$ ./a_star_router --from MainGate --to CSE_Lab_302\n> Path found: 14 nodes · 82.4m indoor route',
  cnn: '$ python traffic_cnn.py --eval gtsrb_test\n> 43 classes evaluated · Test Accuracy: 98.86%',
  tvloss: '$ python tv_loss.py --volume fcd_mri\n> 3D nnU-Net + TV(0.05) · Spatial coherence active',
};

function highlightLine(line) {
  if (!line) return [{ text: ' ', cls: '' }];
  const tokens = [];
  let lastIndex = 0;
  let match;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), cls: 'tok-plain' });
    }
    const text = match[0];
    let cls = 'tok-var';
    if (text.startsWith('//') || text.startsWith('#')) cls = 'tok-comment';
    else if (text.startsWith('"') || text.startsWith("'")) cls = 'tok-string';
    else if (/^\d/.test(text)) cls = 'tok-number';
    else if (KEYWORDS.has(text)) cls = 'tok-keyword';
    else if (TYPES.has(text)) cls = 'tok-type';
    else if (line[match.index + text.length] === '(') cls = 'tok-func';

    tokens.push({ text, cls });
    lastIndex = match.index + text.length;
  }

  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), cls: 'tok-plain' });
  }
  return tokens;
}

export default function AnimatedCodeEditor() {
  const editorRef = useRef(null);
  const isInView = useInView(editorRef, { amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const snippet = codeSnippets[activeIndex];

  const fullText = useMemo(() => snippet.lines.join('\n'), [snippet]);
  const [charCount, setCharCount] = useState(() => (prefersReducedMotion ? fullText.length : 0));

  useEffect(() => {
    setCharCount(prefersReducedMotion ? fullText.length : 0);
  }, [fullText, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !isPlaying || !isInView) return undefined;

    if (charCount < fullText.length) {
      const timer = setTimeout(() => setCharCount((count) => Math.min(count + 4, fullText.length)), 35);
      return () => clearTimeout(timer);
    }

    const pauseTimer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % codeSnippets.length);
    }, 3600);

    return () => clearTimeout(pauseTimer);
  }, [charCount, fullText, isInView, isPlaying, prefersReducedMotion]);

  const visibleText = fullText.slice(0, charCount);
  const visibleLines = visibleText.split('\n');
  const isTyping = charCount < fullText.length;
  const progress = Math.round((charCount / fullText.length) * 100);

  const selectTab = (index) => {
    setActiveIndex(index);
    setCharCount(prefersReducedMotion ? codeSnippets[index].lines.join('\n').length : 0);
  };

  const replay = () => {
    setCharCount(0);
    setIsPlaying(true);
  };

  return (
    <div className="code-window" ref={editorRef}>
      <div className="code-window-head">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="code-tabs" role="tablist" aria-label="Code snippets">
          {codeSnippets.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={idx === activeIndex ? 'active' : ''}
              onClick={() => selectTab(idx)}
            >
              {item.filename}
            </button>
          ))}
        </div>
        <div className="code-controls">
          <button
            type="button"
            className="icon-control"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause typing animation' : 'Resume typing animation'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
          </button>
          <button
            type="button"
            className="icon-control"
            onClick={replay}
            aria-label="Replay typing animation"
            title="Replay"
          >
            <RotateCcw size={12} />
          </button>
          <span className="code-live">
            <i /> {isTyping ? 'TYPING' : 'READY'}
          </span>
        </div>
      </div>

      <div className="code-subbar">
        <span>{snippet.context}</span>
        <span>
          Ln {visibleLines.length}, Col {(visibleLines[visibleLines.length - 1] || '').length + 1}
        </span>
      </div>

      <div className="code-split">
        <div className="code-lines" aria-live="off">
          {snippet.lines.map((_, lineIdx) => {
            const typedLine = visibleLines[lineIdx];
            const showLine = lineIdx < visibleLines.length;
            const isActiveLine = lineIdx === visibleLines.length - 1;
            const tokens = showLine ? highlightLine(typedLine) : [];

            return (
              <div className={`code-line ${isActiveLine ? 'active-line' : ''}`} key={lineIdx}>
                <span className="line-num">{String(lineIdx + 1).padStart(2, '0')}</span>
                <code>
                  {tokens.map((tok, tIdx) => (
                    <span key={tIdx} className={tok.cls}>
                      {tok.text}
                    </span>
                  ))}
                  {isActiveLine && <span className="editor-cursor" aria-hidden="true" />}
                </code>
              </div>
            );
          })}
        </div>

        <aside className="code-sidebar">
          <div>
            <span className="panel-label">{snippet.language} / INFO</span>
            <div className="code-sidebar-rows">
              {snippet.meta.map(([k, v]) => (
                <div className="info-row" key={k}>
                  <span>{k}</span>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="console-box">
            <div className="console-head">
              <span>
                <Activity size={13} className="accent" /> CONSOLE OUTPUT
              </span>
              <span className="console-status">{progress}%</span>
            </div>
            <pre className="console-pre">{CONSOLE_OUTPUTS[snippet.id]}</pre>
            <div className="console-bar">
              <motion.div
                className="console-bar-fill"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.15 }}
              />
            </div>
          </div>
        </aside>
      </div>

      <div className="code-footer">
        <span>
          <Braces size={13} /> {snippet.filename}
        </span>
        <span>
          <Cpu size={13} /> {snippet.language}
        </span>
        <span>
          <Terminal size={13} /> Ready
        </span>
      </div>
    </div>
  );
}
