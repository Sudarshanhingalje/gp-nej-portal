import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { productPages } from './scripts/productPages.js';

const prodCspPlugin = () => ({
  name: 'inject-prod-csp',
  transformIndexHtml(html, ctx) {
    if (ctx.server) return html;
    const csp = [
      "default-src 'self'",
      "img-src 'self' data: blob: https:",
      'frame-src \'self\' blob: https://maps.google.com https://www.google.com https://www.youtube.com',
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data:",
      "connect-src 'self' https://api.open-meteo.com",
      "object-src 'none'",
      "base-uri 'self'",
    ].join('; ');
    return html.replace(
      '<head>',
      `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`
    );
  },
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), prodCspPlugin(), productPages()],
  server: {
    allowedHosts: ['.trycloudflare.com'],
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'query-vendor': ['@tanstack/react-query', 'zustand'],
          'i18n-vendor': ['i18next', 'react-i18next'],
          'form-vendor': ['react-hook-form', '@hookform/resolvers', 'zod'],
        },
      },
    },
  },
  esbuild: mode === 'production' ? { drop: ['console', 'debugger'] } : undefined,
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: true,
    testTimeout: 15000,
  },
}));
