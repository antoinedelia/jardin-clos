import translations from './i18n';
import contactDetails from './contactDetails';
import { getClosureSchema } from './closure';
import { LANGUAGES, SITE_URL, getLanguage, getPageName, pages } from './pages';
import shareImage from './images/home/home-4.jpg';

const IS_PREVIEW = import.meta.env.BASE_URL !== '/';
const OG_LOCALES = { fr: 'fr_FR', en: 'en_GB' };
const SHARE_IMAGE_URL = SITE_URL + shareImage;

// Describes the guest house to search engines: https://schema.org/BedAndBreakfast
function getBusiness(t, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BedAndBreakfast',
    '@id': `${SITE_URL}/#business`,
    name: 'Le Jardin Clos',
    description: t('meta_home_description'),
    url,
    image: SHARE_IMAGE_URL,
    telephone: contactDetails.phoneHref.replace('tel:', ''),
    email: contactDetails.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1 Rue de la iero',
      postalCode: '31190',
      addressLocality: 'Caujac',
      addressRegion: 'Occitanie',
      addressCountry: 'FR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: contactDetails.latitude,
      longitude: contactDetails.longitude,
    },
    priceRange: '100 €',
    paymentAccepted: 'Cash',
    checkinTime: '17:00',
    checkoutTime: '11:00',
    numberOfRooms: 2,
    ...getClosureSchema(),
    petsAllowed: false,
    amenityFeature: ['amenity_pool', 'amenity_garden', 'breakfast_included'].map((name) => ({
      '@type': 'LocationFeatureSpecification',
      name: t(name),
      value: true,
    })),
  };
}

// The title, description and other head tags of the page at this address
export default function getPageMeta(pathname) {
  const lang = getLanguage(pathname);
  const { t } = translations[lang];
  const name = getPageName(pathname);

  if (!name) {
    return [
      { title: `${t('not_found')} | Le Jardin Clos` },
      { name: 'robots', content: 'noindex' },
    ];
  }

  const title = t(`meta_${name}_title`);
  const description = t(`meta_${name}_description`);
  const url = SITE_URL + pages[name][lang];

  return [
    { title },
    { name: 'description', content: description },
    ...(IS_PREVIEW ? [{ name: 'robots', content: 'noindex' }] : []),
    { tagName: 'link', rel: 'canonical', href: url },
    ...LANGUAGES.map((code) => (
      { tagName: 'link', rel: 'alternate', hrefLang: code, href: SITE_URL + pages[name][code] }
    )),
    { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: SITE_URL + pages[name].fr },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Le Jardin Clos' },
    { property: 'og:locale', content: OG_LOCALES[lang] },
    ...LANGUAGES.filter((code) => code !== lang).map((code) => (
      { property: 'og:locale:alternate', content: OG_LOCALES[code] }
    )),
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: SHARE_IMAGE_URL },
    { name: 'twitter:card', content: 'summary_large_image' },
    ...(name === 'home' ? [{ 'script:ld+json': getBusiness(t, url) }] : []),
  ];
}
