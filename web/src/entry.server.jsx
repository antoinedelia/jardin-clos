import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { ServerRouter } from 'react-router';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import createEmotionCache from './emotionCache';

// Only runs at build time (and in the dev server), to turn each page into HTML
export default async function handleRequest(request, status, headers, routerContext) {
  const cache = createEmotionCache();
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);

  const html = await renderToHtml(
    <CacheProvider value={cache}>
      <ServerRouter context={routerContext} url={request.url} />
    </CacheProvider>
  );
  const styles = constructStyleTagsFromChunks(extractCriticalToChunks(html));

  headers.set('Content-Type', 'text/html');
  // A function, because "$" has a special meaning in a replacement string
  return new Response(html.replace('</head>', () => `${styles}</head>`), { status, headers });
}

function renderToHtml(element) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    const output = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(chunk);
        callback();
      },
      final(callback) {
        resolve(Buffer.concat(chunks).toString('utf8'));
        callback();
      },
    });
    const { pipe } = renderToPipeableStream(element, {
      onAllReady: () => pipe(output),
      onShellError: reject,
      // A page that fails to render must fail the build
      onError: reject,
    });
  });
}
