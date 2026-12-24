import { defineConfig } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import { basePath } from './basePath.js';

export default defineConfig(({ isPreview }) => ({
  base: basePath,
  // The production build is plain files, so serve them like the host does
  plugins: isPreview ? [] : [reactRouter()],
  appType: isPreview ? 'mpa' : undefined,
  server: {
    port: 3000,
    open: true,
  },
}));
