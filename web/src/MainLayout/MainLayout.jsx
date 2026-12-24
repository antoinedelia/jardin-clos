import './MainLayout.css';
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '@mui/material/Button';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';

function MainLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const isContactPage = pathname.replace(/\/$/, '') === '/contact';

  return (
    <div className="layout">
      <Header />
      <main className="layout-main">
        <Outlet />
      </main>
      {!isContactPage && (
        <aside className="booking">
          <div className="container booking-content">
            <div>
              <h2>{t('book_title')}</h2>
              <p>{t('book_text')}</p>
            </div>
            <Button variant="contained" size="large" component={Link} to="/contact">
              {t('book_button')}
            </Button>
          </div>
        </aside>
      )}
      <Footer />
      <ScrollRestoration />
    </div>
  );
}

export default MainLayout;
