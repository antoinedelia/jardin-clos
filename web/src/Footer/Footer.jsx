import './Footer.css';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import contactDetails from '../contactDetails';

function Footer() {
  const { t } = useTranslation();
  // Rendered at build time, so the year can be out of date when the page is read
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);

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
