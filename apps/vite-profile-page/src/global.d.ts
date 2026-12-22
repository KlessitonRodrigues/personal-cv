/// <reference types="vite/client" />

declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg';
declare module '*.svg?raw' {
  const content: string;
  export default content;
}
declare module '*.gif';
declare module '*.ttf';
declare module '*.woff';
declare module '*.woff2';
declare module '*.mp4';
