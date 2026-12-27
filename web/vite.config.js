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

export default defineConfig(({ mode }) => ({
  base: basePath,
  // For what depends on the date of the build, see src/closure.js
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  // npm run preview: the production build is plain files, so serve them like the
  // host does. Not based on isPreview, as React Router also starts a preview
  // server during the build, to render the pages.
  plugins: mode === 'static' ? [] : [photos, reactRouter()],
  appType: mode === 'static' ? 'mpa' : undefined,
  server: {
    port: 3000,
    open: true,
  },
}));
