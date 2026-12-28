// CloudFront Function, run on every request before the cache.
// Sends each page's other addresses to its only official one, in a single redirect.

// Addresses that Google and other sites may still link to
const MOVED = {
  '/home/': '/',
  '/house/': '/maison/',
  '/rooms/': '/chambres/',
  '/surroundings/': '/alentours/',
  '/prices/': '/tarifs/',
};

function handler(event) {
  const request = event.request;
  const host = request.headers.host.value;
  const officialHost = host.replace(/^www\./, '');

  let path = request.uri;
  // Pages end with a slash, files have an extension
  const lastPart = path.slice(path.lastIndexOf('/') + 1);
  if (lastPart && !lastPart.includes('.')) path += '/';
  path = MOVED[path] || path;

  if (host === officialHost && path === request.uri) {
    // S3 only knows files, not folders
    if (path.endsWith('/')) request.uri = `${path}index.html`;
    return request;
  }

  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: {
      location: { value: `https://${officialHost}${path}${getQuery(request.querystring)}` },
    },
  };
}

function getQuery(querystring) {
  const parts = [];
  for (const name in querystring) {
    const param = querystring[name];
    const values = param.multiValue || [param];
    values.forEach((item) => parts.push(item.value ? `${name}=${item.value}` : name));
  }
  return parts.length ? `?${parts.join('&')}` : '';
}
