import Markdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import styled, { css } from 'styled-components';

import { cssSize } from 'src/styles/styles.utils';

export const Container = styled.div(
  ({ theme }) => css`
    display: flex;
    flex-direction: column;
    gap: ${cssSize(4)};
    width: 100%;
    font-size: ${theme.fontSize.md};
    line-height: 1.6;
    color: ${theme.colors.text1};

    & > *:first-child {
      margin-top: 0;
    }
    & > *:last-child {
      margin-bottom: 0;
    }
    h1,
    h2 {
      color: ${theme.colors.text1};
      line-height: 1.25;
      margin: ${cssSize(4)} 0 ${cssSize(2)};
      padding-bottom: ${cssSize(1.5)};
      border-bottom: ${theme.border.md};
    }
    h3,
    h4,
    h5,
    h6 {
      color: ${theme.colors.text2};
      line-height: 1.3;
      margin: ${cssSize(3)} 0 ${cssSize(1.5)};
    }
    p {
      font-size: ${theme.fontSize.md};
      line-height: 1.6;
    }
    a {
      color: ${theme.colors.main};
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
    ul,
    ol {
      display: flex;
      flex-direction: column;
      gap: ${cssSize(1.5)};
      margin-left: ${cssSize(10)};
      padding-left: 0;
    }
    ul {
      list-style: disc;
    }
    ol {
      list-style: decimal;
    }
    li {
      &::marker {
        color: ${theme.colors.main};
      }
      & > ul,
      & > ol {
        margin-top: ${cssSize(1.5)};
      }
    }
    blockquote {
      margin: 0;
      padding: ${cssSize(2)} ${cssSize(3)};
      border-left: ${cssSize(0.8)} solid ${theme.colors.main};
      background-color: ${theme.colors.bg2};
      color: ${theme.colors.text3};

      p {
        font-size: ${theme.fontSize.sm};
      }
    }
    code {
      color: ${theme.colors.main};
    }
    pre {
      color: ${theme.colors.text1};
      background-color: ${theme.colors.bg2};
      padding: ${cssSize(2)} ${cssSize(4)};
      overflow-x: auto;
      code {
        color: inherit;
        font-size: ${theme.fontSize.xs};
        line-height: 1.5;
      }
    }
    .hljs-comment,
    .hljs-quote,
    .hljs-meta {
      color: ${theme.colors.gray};
      font-style: italic;
    }
    .hljs-keyword,
    .hljs-selector-tag,
    .hljs-literal,
    .hljs-section,
    .hljs-link,
    .hljs-name,
    .hljs-strong {
      color: ${theme.colors.main};
      font-weight: 600;
    }
    .hljs-string,
    .hljs-regexp,
    .hljs-addition,
    .hljs-attribute,
    .hljs-template-tag,
    .hljs-template-variable {
      color: ${theme.colors.blue};
    }
    .hljs-number,
    .hljs-symbol,
    .hljs-bullet,
    .hljs-variable,
    .hljs-attr,
    .hljs-selector-id,
    .hljs-selector-class,
    .hljs-built_in,
    .hljs-type {
      color: ${theme.colors.orange};
    }
    .hljs-title,
    .hljs-title.function_,
    .hljs-title.class_ {
      color: ${theme.colors.main};
      font-weight: 600;
    }
    .hljs-tag,
    .hljs-punctuation,
    .hljs-operator {
      color: ${theme.colors.text3};
    }
    .hljs-deletion {
      color: ${theme.colors.main};
    }
    hr {
      border: none;
      border-top: ${theme.border.sm};
    }
    img {
      max-width: 100%;
      height: auto;
      border-radius: ${theme.radius.md};
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      padding: ${cssSize(1.5)} ${cssSize(2)};
      border: ${theme.border.sm};
      text-align: left;
    }
    th {
      background-color: ${theme.colors.bg3};
      color: ${theme.colors.text1};
    }
  `,
);

const MarkdownView = ({ markdown }: { markdown: string }) => {
  return (
    <Container>
      <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
        {markdown}
      </Markdown>
    </Container>
  );
};

export default MarkdownView;
