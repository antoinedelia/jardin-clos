import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles';

import '@fontsource-variable/mulish/wght.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import './index.css';
import './i18n';
import theme from './theme';
import MainLayout from './MainLayout/MainLayout';
import Home from './Home/Home';
import Contact from './Contact/Contact';
import Prices from './Prices/Prices';
import Surroundings from './Surroundings/Surroundings';
import Rooms from './Rooms/Rooms';
import House from './House/House';
import ErrorPage from './ErrorPage/ErrorPage';

const root = ReactDOM.createRoot(document.getElementById('root'));

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/house', element: <House /> },
      { path: '/rooms', element: <Rooms /> },
      { path: '/surroundings', element: <Surroundings /> },
      { path: '/prices', element: <Prices /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <ErrorPage /> },
    ],
  },
], {
  // "/" in production, a subfolder in pull request previews
  basename: import.meta.env.BASE_URL,
});

root.render(
  <React.StrictMode>
    {/* Puts MUI's styles in a CSS layer, so the plain CSS files always win */}
    <StyledEngineProvider enableCssLayer>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </StyledEngineProvider>
  </React.StrictMode>
);
