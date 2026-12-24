import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import usePageLinks from '../usePageLinks';

function ErrorPage() {
  const { t } = useTranslation();
  const { linkTo } = usePageLinks();

  return (
    <section className="section container">
      <h1>{t('not_found')}</h1>
      <p className="intro">{t('not_found_text')}</p>
      <p className="intro"><Link to={linkTo('home')}>{t('back_home')}</Link></p>
    </section>
  );
}

export default ErrorPage;
