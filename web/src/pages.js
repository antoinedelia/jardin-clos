// Every page and its address in each language. The routes, menus, language
// links, canonical URLs and sitemap all come from here.
// Addresses end with a slash because each page is a folder with an index.html:
// without it, the host answers with a redirect.
export const SITE_URL = 'https://jardinclos.fr';

export const LANGUAGES = ['fr', 'en'];

export const pages = {
  home: { file: './Home/Home.jsx', fr: '/', en: '/en/' },
  house: { file: './House/House.jsx', fr: '/maison/', en: '/en/house/' },
  rooms: { file: './Rooms/Rooms.jsx', fr: '/chambres/', en: '/en/rooms/' },
  surroundings: { file: './Surroundings/Surroundings.jsx', fr: '/alentours/', en: '/en/surroundings/' },
  prices: { file: './Prices/Prices.jsx', fr: '/tarifs/', en: '/en/prices/' },
  contact: { file: './Contact/Contact.jsx', fr: '/contact/', en: '/en/contact/' },
};

export const pagePaths = LANGUAGES.flatMap((lang) => Object.values(pages).map((page) => page[lang]));

// Only used to build 404.html
export const NOT_FOUND_PATH = '/404/';

// Addresses from before the French pages had French names
export const legacyPaths = {
  '/house': pages.house.fr,
  '/rooms': pages.rooms.fr,
  '/surroundings': pages.surroundings.fr,
  '/prices': pages.prices.fr,
};

export function getLanguage(pathname) {
  return /^\/en(\/|$)/.test(pathname) ? 'en' : 'fr';
}

// The name of the page at this address, or undefined if there is none
export function getPageName(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return Object.keys(pages).find((name) => LANGUAGES.some((lang) => pages[name][lang] === path));
}
