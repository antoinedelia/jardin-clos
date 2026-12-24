import { useTranslation } from 'react-i18next';
import PhotoSection from '../PhotoSection/PhotoSection';

import lounge1 from '../images/house/lounge-1.jpg?photo';
import lounge2 from '../images/house/lounge-2.jpg?photo';
import lounge3 from '../images/house/lounge-3.jpg?photo';
import lounge4 from '../images/house/lounge-4.jpg?photo';
import lounge5 from '../images/house/lounge-5.jpg?photo';
import lounge6 from '../images/house/lounge-6.jpg?photo';
import lounge7 from '../images/house/lounge-7.jpeg?photo';

import garden1 from '../images/house/garden-1.jpg?photo';
import garden2 from '../images/house/garden-2.jpg?photo';
import garden3 from '../images/house/garden-3.jpg?photo';
import garden4 from '../images/house/garden-4.jpg?photo';
import garden5 from '../images/house/garden-5.jpg?photo';
import garden6 from '../images/house/garden-6.jpg?photo';

const loungeImages = [
  { img: lounge1, title: 'photo_lounge_1' },
  { img: lounge2, title: 'photo_lounge_2' },
  { img: lounge3, title: 'photo_lounge_3' },
  { img: lounge4, title: 'photo_lounge_4' },
  { img: lounge5, title: 'photo_lounge_5' },
  { img: lounge6, title: 'photo_lounge_6' },
  { img: lounge7, title: 'photo_lounge_7' },
];

const gardenImages = [
  { img: garden1, title: 'photo_garden_1' },
  { img: garden2, title: 'photo_garden_2' },
  { img: garden3, title: 'photo_garden_3' },
  { img: garden4, title: 'photo_garden_4' },
  { img: garden5, title: 'photo_garden_5' },
  { img: garden6, title: 'photo_garden_6' },
];

function House() {
  const { t } = useTranslation();

  return (
    <>
      <h1 className="page-title container">{t('heading_house')}</h1>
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
