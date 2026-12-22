import { createGlobalStyle, css } from 'styled-components';

import '../public/fonts/roboto500.woff2';
import '../public/fonts/roboto700.woff2';
import { cssSize, screenSize } from './styles.utils';

export default createGlobalStyle(
  ({ theme }) => css`
    * {
      margin: 0;
      padding: 0;
      outline: 0;
      box-sizing: border-box;
      scroll-behavior: smooth;
    }
    html {
      font-size: 16px;
    }
    body {
      font-size: ${theme.fontSize.md};
      min-height: 100vh;
    }
    html,
    body {
      font-family: 'Roboto', sans-serif;
      font-weight: normal;
      color: ${theme.colors.text4};
      overflow-x: clip;
      transition: background 0.3s;
    }
    h1 {
      font-size: ${theme.fontSize.h1};
      font-weight: bolder;
    }
    h2 {
      font-size: ${theme.fontSize.h2};
      font-weight: bolder;
    }
    h3 {
      font-size: ${theme.fontSize.h3};
      font-weight: bolder;
    }
    h4 {
      font-size: ${theme.fontSize.h4};
    }
    h5 {
      font-size: ${theme.fontSize.h5};
    }
    h6 {
      font-size: ${theme.fontSize.h6};
    }
    p {
      font-size: ${theme.fontSize.md};
      line-height: 22px;
    }
    ul {
      list-style: none;
    }
    a {
      color: unset;
      text-decoration: underline;
    }
    b,
    small {
      color: ${theme.colors.main};
    }
    em {
      font-style: normal;
      font-weight: normal;
      font-size: ${theme.fontSize.sm};
      opacity: 0.8;
    }
    mark {
      font-size: ${theme.fontSize.sm};
    }
    small {
      font-size: ${theme.fontSize.sm};
    }
    label > b {
      font-size: ${theme.fontSize.label};
    }
    button,
    select {
      min-height: ${cssSize(9)};
      display: flex;
      align-items: center;
      gap: ${cssSize(1)};
      padding: 0 ${cssSize(2)};
      background-color: transparent;
      outline: none;
      border: none;
      border-radius: ${theme.radius.sm};
      cursor: pointer;
    }
    body::-webkit-scrollbar,
    div::-webkit-scrollbar {
      width: ${cssSize(3.5)};
    }
    body::-webkit-scrollbar-track,
    div::-webkit-scrollbar-track {
      background: #0000;
    }
    body::-webkit-scrollbar-thumb,
    div::-webkit-scrollbar-thumb {
      background: ${theme.colors.main};
      border-radius: 0px;
    }
    body::-webkit-scrollbar-thumb:hover,
    div::-webkit-scrollbar-thumb:hover {
      background: ${theme.colors.mainBg};
    }
    #root {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .custom-bg {
      fill: ${theme.colors.mainBg};
    }
    @media (max-width: ${screenSize.tablet}px) {
      html {
        font-size: 15px;
      }
    }

    .markdown-wrapper {
      display: flex;
      flex-direction: column;
      gap: ${cssSize(3)};
      width: 100%;
      font-size: ${theme.fontSize.md};
      line-height: 1.6;
      color: ${theme.colors.text4};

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
        padding-bottom: ${cssSize(1.5)};
        border-bottom: ${theme.border.md};
      }
      h3,
      h4,
      h5,
      h6 {
        color: ${theme.colors.text1};
        line-height: 1.3;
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
        padding-left: ${cssSize(5)};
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
        border-radius: ${theme.radius.sm};
        background-color: ${theme.colors.bg3};
        color: ${theme.colors.text3};
        p {
          font-size: ${theme.fontSize.sm};
        }
      }
      code {
        font-family: monospace;
        font-size: ${theme.fontSize.xs};
        padding: ${cssSize(0.5)} ${cssSize(1)};
        border-radius: ${theme.radius.sm};
        background-color: ${theme.colors.bg3};
        color: ${theme.colors.main};
      }
      pre {
        overflow-x: auto;
        padding: ${cssSize(3)};
        border: ${theme.border.sm};
        border-radius: ${theme.radius.md};
        background-color: ${theme.colors.bg2};
        code {
          padding: 0;
          background-color: transparent;
          color: inherit;
          font-size: ${theme.fontSize.sm};
        }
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
    }
  `,
);
