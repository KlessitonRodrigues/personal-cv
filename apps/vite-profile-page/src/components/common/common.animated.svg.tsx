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
  const scripts: string[] = [];

  // Extract JavaScript and leave everything else untouched.
  const svg = raw
    .replace(SCRIPT_TAG, (_match, source: string) => {
      const script = source.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '').trim();

      if (script) scripts.push(script);

      return '';
    })
    .replace(SCRIPT_MARKER, '')
    .trim();

  return {
    svg,
    script: scripts.join('\n'),
  };
};

const executeSvgScript = (script: string, host: HTMLDivElement): (() => void) => {
  const root = host.querySelector('svg');

  if (!root) {
    throw new Error('SVG element not found');
  }

  const intervals = new Set<number>();

  // Scope DOM queries to this SVG.
  const svgDocument = {
    getElementById: (id: string) => {
      if (root.id === id) return root;

      return Array.from(root.querySelectorAll('[id]')).find(element => element.id === id) ?? null;
    },

    querySelector: (selector: string) => root.querySelector(selector),

    querySelectorAll: (selector: string) => root.querySelectorAll(selector),
  };

  // Track timers so they can be cleaned up.
  const svgWindow = {
    setInterval: (handler: TimerHandler, delay?: number) => {
      const id = window.setInterval(handler, delay);
      intervals.add(id);
      return id;
    },

    clearInterval: (id: number) => {
      window.clearInterval(id);
      intervals.delete(id);
    },
  };

  const cleanup = () => {
    intervals.forEach(id => window.clearInterval(id));
    intervals.clear();
  };

  try {
    const execute = new Function('document', 'window', 'root', script) as (
      document: typeof svgDocument,
      window: typeof svgWindow,
      root: SVGSVGElement,
    ) => void;

    execute(svgDocument, svgWindow, root);
  } catch (error) {
    cleanup();
    throw error;
  }

  return cleanup;
};

const AnimatedSvg = ({ src, className, onScriptError }: IAnimatedSvgProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const errorCallbackRef = useRef(onScriptError);

  const [content, setContent] = useState<ParsedSvg>({
    svg: '',
    script: '',
  });

  useEffect(() => {
    errorCallbackRef.current = onScriptError;
  }, [onScriptError]);

  // Load the SVG and retry a few seconds later if the fetch fails.
  useEffect(() => {
    if (!src) return;

    const controller = new AbortController();
    let retryTimer: number | undefined;

    setContent({ svg: '', script: '' });

    const load = () => {
      fetch(src, { signal: controller.signal })
        .then(response => {
          if (!response.ok) {
            throw new Error(`Failed to load SVG (${response.status})`);
          }

          return response.text();
        })
        .then(raw => {
          if (!controller.signal.aborted) {
            setContent(parseSvg(raw));
          }
        })
        .catch(error => {
          if (controller.signal.aborted) return;

          console.error('AnimatedSvg fetch error:', error);
          retryTimer = window.setTimeout(load, RETRY_DELAY);
        });
    };

    load();

    return () => {
      controller.abort();
      if (retryTimer) window.clearTimeout(retryTimer);
    };
  }, [src]);

  // Execute SVG JavaScript after inserting its markup.
  useEffect(() => {
    const host = containerRef.current;

    if (!host || !content.script) return;

    try {
      return executeSvgScript(content.script, host);
    } catch (error) {
      errorCallbackRef.current?.(error);
      console.error('AnimatedSvg script error:', error);
    }
  }, [content.svg, content.script]);

  return (
    <div className={[HOST_CLASS, className].filter(Boolean).join(' ')}>
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: content.svg }} />
    </div>
  );
};

export default AnimatedSvg;
