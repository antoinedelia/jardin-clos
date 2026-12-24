import { useLocation } from 'react-router';
import { getLanguage, getPageName, pages } from './pages';

// Links that stay in the language of the current page
export default function usePageLinks() {
  const { pathname } = useLocation();
  const lang = getLanguage(pathname);
  const pageName = getPageName(pathname);

  return {
    lang,
    pageName,
    linkTo: (name) => pages[name][lang],
    // The current page in another language, or its home page on a 404
    translationOf: (otherLang) => pages[pageName ?? 'home'][otherLang],
  };
}
