import './MainLayout.css';
import { Link, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import Button from '@mui/material/Button';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import usePageLinks from '../usePageLinks';

function MainLayout() {
  const { t } = useTranslation();
  const { linkTo, pageName } = usePageLinks();

  return (
    <div className="layout">
      <Header />
      <main className="layout-main">
        <Outlet />
      </main>
      {pageName !== 'contact' && (
        <aside className="booking">
          <div className="container booking-content">
            <div>
              <h2>{t('book_title')}</h2>
              <p>{t('book_text')}</p>
            </div>
            <Button variant="contained" size="large" component={Link} to={linkTo('contact')}>
              {t('book_button')}
            </Button>
          </div>
        </aside>
      )}
      <Footer />
    </div>
  );
}

export default MainLayout;
