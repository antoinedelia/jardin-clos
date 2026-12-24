import { I18nextProvider } from 'react-i18next';
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import '@fontsource-variable/mulish/wght.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/pinyon-script/400.css';
import './index.css';
import translations from './i18n';
import { getLanguage } from './pages';
import getPageMeta from './pageMeta';
import theme from './theme';

const BASE_URL = import.meta.env.BASE_URL;

export const meta = ({ location }) => getPageMeta(location.pathname);

export function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <html lang={getLanguage(pathname)}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fbf8f3" />
        {/* Before any other style: the order of the layers is set by their first mention */}
        <style>{'@layer theme, base, mui, components, utilities;'}</style>
        <Meta />
        <link rel="icon" href={`${BASE_URL}favicon.ico`} />
        <link rel="apple-touch-icon" href={`${BASE_URL}logo192.png`} />
        <link rel="manifest" href={`${BASE_URL}manifest.json`} />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Root() {
  const { pathname } = useLocation();

  return (
    <I18nextProvider i18n={translations[getLanguage(pathname)]}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Outlet />
      </ThemeProvider>
    </I18nextProvider>
  );
}

export default Root;
