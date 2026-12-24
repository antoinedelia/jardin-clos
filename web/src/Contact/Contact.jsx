import './Contact.css';
import { useTranslation } from 'react-i18next';
import contactDetails from '../contactDetails';

function Contact() {
  const { t } = useTranslation();

  return (
    <>
      <h1 className="page-title container">{t('Contact Us')}</h1>
      <section className="section container contact">
        <dl className="contact-details">
          <dt>{t('Phone')}</dt>
          <dd><a href={contactDetails.phoneHref}>{contactDetails.phone}</a></dd>
          <dt>{t('Email')}</dt>
          <dd><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></dd>
          <dt>{t('Address')}</dt>
          <dd>{contactDetails.address}</dd>
          <dt>{t('GPS')}</dt>
          <dd>
            {t('Latitude')} {contactDetails.latitude.toFixed(6)}<br />
            {t('Longitude')} {contactDetails.longitude.toFixed(6)}
          </dd>
        </dl>
        <iframe
          className="contact-map"
          title={t('Access')}
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=1.4663743972778323%2C43.29850241256561%2C1.468627452850342%2C43.29969122176334&amp;layer=mapnik&amp;marker=43.29884500282183%2C1.4676028490066528"
        />
      </section>
    </>
  );
}

export default Contact;
