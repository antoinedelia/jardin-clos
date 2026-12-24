import { defineConfig } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import { imagetools } from 'vite-imagetools';
import { basePath } from './basePath.js';

// import photo from './photo.jpg?photo' gives a WebP in several widths, for <Photo>
const photos = imagetools({
  defaultDirectives: (url) => new URLSearchParams(
    url.searchParams.has('photo')
      ? { w: '480;800;1280', withoutEnlargement: 'true', format: 'webp', quality: '75', as: 'img' }
      : {}
  ),
});

export default defineConfig(({ isPreview }) => ({
  base: basePath,
  // The production build is plain files, so serve them like the host does
  plugins: isPreview ? [] : [photos, reactRouter()],
  appType: isPreview ? 'mpa' : undefined,
  server: {
    port: 3000,
    open: true,
  },
}));
