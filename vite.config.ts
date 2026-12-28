import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    // Publish the PNG drawings as WebP, which is far smaller. The files in pictures/ are not changed.
    // It also makes the small copies of the photos requested in src/data/smallPhotos.ts.
    imagetools({
      include: /^[^?]+\.(jpe?g|png)(\?.*)?$/i, // The default skips names ending in .JPG.
      defaultDirectives: (url) =>
        new URLSearchParams(/\.png$/i.test(url.pathname) ? 'format=webp&quality=82' : ''),
    }),
  ],
});
