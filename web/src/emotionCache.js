import createCache from '@emotion/cache';

// Puts MUI's styles in a CSS layer, so the plain CSS files always win.
// Does the same as MUI's <StyledEngineProvider enableCssLayer>, which doesn't
// support rendering the pages at build time.
export default function createEmotionCache() {
  const cache = createCache({ key: 'mui' });
  // Leaves the styles out of the page body, entry.server.jsx puts them in the head
  cache.compat = true;

  const insert = cache.insert;
  cache.insert = (selector, serialized, ...rest) => {
    const layered = serialized.styles.startsWith('@layer mui')
      ? serialized
      : { ...serialized, styles: `@layer mui {${serialized.styles}}` };
    return insert(selector, layered, ...rest);
  };
  return cache;
}
