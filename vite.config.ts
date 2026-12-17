import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base './' ensures the static build works on GitHub Pages under any
// repository subpath (e.g. https://<user>.github.io/<repo>/) as well as custom
// domains, Vercel, Netlify, and Cloudflare Pages without reconfiguration.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
