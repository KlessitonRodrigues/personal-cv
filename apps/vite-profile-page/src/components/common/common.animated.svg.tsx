import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';

const STYLE_BLOCK = /<!--\s*style([\s\S]*?)-->/i;
const SCRIPT_BLOCK = /<!--\s*script([\s\S]*?)-->/i;
const STYLE_TAG = /<style[^>]*>([\s\S]*?)<\/style>/i;
const SCRIPT_TAG = /<script[^>]*>([\s\S]*?)<\/script>/i;

const extract = (raw: string, ...patterns: RegExp[]) => {
  for (const pattern of patterns) {
    const match = raw.match(pattern);
    if (match) return match[1].trim();
  }
  return '';
};

const strip = (raw: string, ...patterns: RegExp[]) =>
  patterns.reduce((result, pattern) => result.replace(pattern, ''), raw);

const parseSvg = (raw: string) => {
  const style = extract(raw, STYLE_BLOCK, STYLE_TAG);
  const script = extract(raw, SCRIPT_BLOCK, SCRIPT_TAG);
  const svg = strip(raw, STYLE_BLOCK, SCRIPT_BLOCK, STYLE_TAG, SCRIPT_TAG).trim();

  return { svg, style, script };
};

const Container = styled.div(
  () => css`
    width: 100%;
    height: 100%;

    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
);

type IAnimatedSvgProps = {
  src: string;
  onScriptError?: (error: unknown) => void;
};

const AnimatedSvg = (props: IAnimatedSvgProps) => {
  const { src, onScriptError } = props;
  const [{ svg, style, script }, setParsed] = useState(() => parseSvg(''));

  useEffect(() => {
    if (!src) return;

    const controller = new AbortController();

    fetch(src, { signal: controller.signal })
      .then(response => {
        if (!response.ok) {
          throw new Error(`Failed to load SVG (${response.status})`);
        }
        return response.text();
      })
      .then(raw => setParsed(parseSvg(raw)))
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error('AnimatedSvg fetch error:', error);
      });

    return () => controller.abort();
  }, [src]);

  useEffect(() => {
    if (!script) return;

    try {
      new Function(script)();
    } catch (error) {
      onScriptError?.(error);
      console.error('AnimatedSvg script error:', error);
    }
  }, [script, onScriptError]);

  return (
    <Container>
      {style ? <style dangerouslySetInnerHTML={{ __html: style }} /> : null}
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </Container>
  );
};

export default AnimatedSvg;
