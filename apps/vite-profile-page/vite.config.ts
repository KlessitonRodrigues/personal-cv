import react from '@vitejs/plugin-react';
import { cpSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const copyBlogPlugin = (): Plugin => {
  let outDir = 'dist';

  return {
    name: 'copy-blog',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      cpSync(path.resolve(rootDir, 'src/public/blog'), path.join(outDir, 'blog'), {
        recursive: true,
      });
    },
  };
};

export default defineConfig({
  plugins: [react(), copyBlogPlugin()],
  appType: 'spa',
  base: '/',
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 20,
            },
            {
              name: 'router-vendor',
              test: /node_modules[\\/](react-router|react-router-dom)[\\/]/,
              priority: 15,
            },
            {
              name: 'i18n-vendor',
              test: /node_modules[\\/](i18next|react-i18next|html-parse-stringify|use-sync-external-store)[\\/]/,
              priority: 15,
            },
            {
              name: 'styled-vendor',
              test: /node_modules[\\/](styled-components|stylis|@emotion)[\\/]/,
              priority: 15,
            },
          ],
        },
      },
    },
  },
});
