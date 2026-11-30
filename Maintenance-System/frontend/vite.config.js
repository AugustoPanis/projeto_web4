import { defineConfig } from 'vite';
import { cpSync } from 'node:fs';

export default defineConfig({
  plugins: [
    {
      name: 'copy-pages',
      closeBundle() {
        cpSync('pages', 'dist/pages', {
          recursive: true
        });
      }
    }
  ]
});