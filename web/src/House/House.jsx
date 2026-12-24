import { useTranslation } from 'react-i18next';
import PhotoSection from '../PhotoSection/PhotoSection';

import lounge1 from '../images/house/lounge-1.jpg';
import lounge2 from '../images/house/lounge-2.jpg';
import lounge3 from '../images/house/lounge-3.jpg';
import lounge4 from '../images/house/lounge-4.jpg';
import lounge5 from '../images/house/lounge-5.jpg';
import lounge6 from '../images/house/lounge-6.jpg';
import lounge7 from '../images/house/lounge-7.jpeg';

import garden1 from '../images/house/garden-1.jpg';
import garden2 from '../images/house/garden-2.jpg';
import garden3 from '../images/house/garden-3.jpg';
import garden4 from '../images/house/garden-4.jpg';
import garden5 from '../images/house/garden-5.jpg';
import garden6 from '../images/house/garden-6.jpg';

const loungeImages = [
  { img: lounge1, title: 'Salon - Canapé' },
  { img: lounge2, title: 'Salon - Télévision' },
  { img: lounge3, title: 'Salon - Baby-foot' },
  { img: lounge4, title: 'Coin bureau' },
  { img: lounge5, title: 'Coin bureau 2' },
  { img: lounge6, title: 'Baby-foot' },
  { img: lounge7, title: 'Cuisine - Petit-déjeuner' },
];

const gardenImages = [
  { img: garden1, title: 'Piscine' },
  { img: garden2, title: 'Hamac' },
  { img: garden3, title: 'Fleurs' },
  { img: garden4, title: 'Entrée' },
  { img: garden5, title: 'Puits' },
  { img: garden6, title: 'Maison' },
];

function House() {
  const { t } = useTranslation();

  return (
    <>
      <h1 className="page-title container">{t('house')}</h1>
      <PhotoSection
        id="lounge"
        title={t('lounge')}
        description={t('lounge_description')}
        images={loungeImages}
      />
      <PhotoSection
        id="garden"
        title={t('garden')}
        description={t('garden_description')}
        images={gardenImages}
      />
    </>
  );
}

export default House;
