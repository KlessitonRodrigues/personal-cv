import { useEffect, useRef, useState } from 'react';

const HOST_CLASS = 'animated-svg-host';
const RETRY_DELAY = 3000;
const SCRIPT_TAG = /<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi;
const SCRIPT_MARKER = /<!--\s*script\s*-->/gi;

type ParsedSvg = {
  svg: string;
  script: string;
};

type IAnimatedSvgProps = {
  src: string;
  className?: string;
  onScriptError?: (error: unknown) => void;
};

const parseSvg = (raw: string): ParsedSvg => {
  const scripts = [...raw.matchAll(SCRIPT_TAG)].map(([, source]) =>
    source.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '').trim(),
  );
  const svg = raw.replace(SCRIPT_TAG, '').replace(SCRIPT_MARKER, '').trim();

  return { svg, script: scripts.filter(Boolean).join('\n') };
};

const runScript = (script: string, root: SVGSVGElement) => {
  const intervals = new Set<number>();

  const elements = new Map<string, Element>();
  root.querySelectorAll('[id]').forEach(element => elements.set(element.id, element));
  if (root.id) elements.set(root.id, root);

  const scopedDocument = {
    getElementById: (id: string) => elements.get(id) ?? null,
    querySelector: (selector: string) => root.querySelector(selector),
    querySelectorAll: (selector: string) => root.querySelectorAll(selector),
  };

  const scopedWindow = {
    setInterval: (handler: TimerHandler, delay?: number) => {
      const id = globalThis.setInterval(handler, delay);
      intervals.add(id);
      return id;
    },
    clearInterval: (id: number) => {
      globalThis.clearInterval(id);
      intervals.delete(id);
    },
  };

  const clearAll = () => intervals.forEach(id => globalThis.clearInterval(id));

  try {
    const execute = new Function('document', 'window', 'root', script) as (
      document: typeof scopedDocument,
      window: typeof scopedWindow,
      root: SVGSVGElement,
    ) => void;

    execute(scopedDocument, scopedWindow, root);
  } catch (error) {
    clearAll();
    throw error;
  }

  return clearAll;
};

const AnimatedSvg = ({ src, className, onScriptError }: IAnimatedSvgProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const errorCallbackRef = useRef(onScriptError);
  const [content, setContent] = useState<ParsedSvg>({ svg: '', script: '' });

  useEffect(() => {
    errorCallbackRef.current = onScriptError;
  }, [onScriptError]);

  // Load the SVG and retry a few seconds later if the fetch fails.
  useEffect(() => {
    if (!src) return;

    const controller = new AbortController();
    let retryTimer: number | undefined;

    const load = async () => {
      try {
        const response = await fetch(src, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Failed to load SVG (${response.status})`);
        }

        setContent(parseSvg(await response.text()));
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error('AnimatedSvg fetch error:', error);
        retryTimer = window.setTimeout(load, RETRY_DELAY);
      }
    };

    setContent({ svg: '', script: '' });
    load();

    return () => {
      controller.abort();
      if (retryTimer) window.clearTimeout(retryTimer);
    };
  }, [src]);

  // Execute the SVG script once its markup has been inserted.
  useEffect(() => {
    const root = containerRef.current?.querySelector<SVGSVGElement>('svg');

    if (!root || !content.script) return;

    try {
      return runScript(content.script, root);
    } catch (error) {
      errorCallbackRef.current?.(error);
      console.error('AnimatedSvg script error:', error);
    }
  }, [content]);

  return (
    <div className={[HOST_CLASS, className].filter(Boolean).join(' ')}>
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: content.svg }} />
    </div>
  );
};

export default AnimatedSvg;
