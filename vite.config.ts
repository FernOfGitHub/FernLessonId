import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    // Publish the PNG drawings as WebP, which is far smaller. The files in pictures/ are not changed.
    imagetools({
      defaultDirectives: (url) =>
        new URLSearchParams(/\.png$/i.test(url.pathname) ? 'format=webp&quality=82' : ''),
    }),
  ],
});
