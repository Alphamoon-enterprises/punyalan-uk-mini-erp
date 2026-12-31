import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/punyalan-uk-mini-erp/' : '/',
  plugins: [react(), tailwindcss(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['icons/icon.svg'],
    manifest: {
      id: './',
      name: 'Punyalan UK Mini ERP',
      short_name: 'Punyalan',
      description: 'A calmer workspace for Punyalan business operations.',
      start_url: './',
      scope: './',
      display: 'standalone',
      background_color: '#f8f7fc',
      theme_color: '#f8f7fc',
      icons: [{ src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
    },
  })],
});