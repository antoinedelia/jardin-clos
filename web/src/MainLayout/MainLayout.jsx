import './MainLayout.css';
import { Link, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import Button from '@mui/material/Button';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import usePageLinks from '../usePageLinks';
import { formatDate, useClosure } from '../closure';

function MainLayout() {
  const { t } = useTranslation();
  const { lang, linkTo, pageName } = usePageLinks();
  const closure = useClosure();
  const closureDates = closure && {
    from: formatDate(closure.from, lang),
    to: formatDate(closure.reopening, lang),
  };

  return (
    <div className="layout">
      <Header />
      {closure && (
        <aside className="closure">
          <p className="container">
            <strong>{t('closure_notice', closureDates)}</strong>{' '}
            <span>{t('closure_booking', closureDates)}</span>
          </p>
        </aside>
      )}
      <main className="layout-main">
        <Outlet />
      </main>
      {pageName !== 'contact' && (
        <aside className="booking">
          <div className="container booking-content">
            <div>
              <h2>{t('book_title')}</h2>
              <p>{closure ? t('closure_book_text', closureDates) : t('book_text')}</p>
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
