import { defineConfig } from 'vite';
import { cpSync } from 'node:fs';

export default defineConfig({
  plugins: [
    {
      name: 'copy-static-assets',
      closeBundle() {
        cpSync('pages', 'dist/pages', { recursive: true });
        cpSync('css', 'dist/css', { recursive: true });
      }
    }
  ]
});