import './Footer.css';
import { useTranslation } from 'react-i18next';
import contactDetails from '../contactDetails';

function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <p className="footer-brand">{t('jardin_clos')}</p>
          <p>{contactDetails.address}</p>
        </div>
        <div className="footer-links">
          <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
        </div>
        <p className="footer-copyright">© {year} Jardin Clos</p>
      </div>
    </footer>
  );
}

export default Footer;
