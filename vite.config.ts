import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { readFileSync } from 'fs';

// Parse package.json to get version
const packageJson = JSON.parse(readFileSync('./package.json', 'utf8'));

export default defineConfig({
  plugins: [sveltekit(), tailwindcss()],
  define: {
    'import.meta.env.APP_VERSION': JSON.stringify(packageJson.version)
  }
});
