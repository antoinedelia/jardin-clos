import { layout, route } from '@react-router/dev/routes';
import { LANGUAGES, pages } from './pages.js';

export default [
  layout('./MainLayout/MainLayout.jsx', [
    ...LANGUAGES.flatMap((lang) =>
      Object.entries(pages).map(([name, page]) => route(page[lang], page.file, { id: `${name}-${lang}` }))
    ),
    route('*', './ErrorPage/ErrorPage.jsx'),
  ]),
];
