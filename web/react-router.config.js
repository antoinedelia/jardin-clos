import finishBuild from './scripts/finishBuild.js';
import { basePath } from './basePath.js';
import { NOT_FOUND_PATH, pagePaths } from './src/pages.js';

export default {
  appDirectory: 'src',
  buildDirectory: 'dist',
  basename: basePath,
  // No server in production: every page becomes an HTML file at build time
  ssr: false,
  prerender: [...pagePaths, NOT_FOUND_PATH],
  // The whole site is known up front, there is no server to ask for more routes
  routeDiscovery: { mode: 'initial' },
  buildEnd: finishBuild,
};
