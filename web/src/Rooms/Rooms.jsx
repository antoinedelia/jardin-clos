import { useTranslation } from 'react-i18next';
import PhotoSection from '../PhotoSection/PhotoSection';
import rooms from '../rooms';

function Rooms() {
  const { t } = useTranslation();

  return (
    <>
      <h1 className="page-title container">{t('rooms')}</h1>
      {rooms.map((room) => (
        <PhotoSection
          key={room.id}
          id={room.id}
          title={t(room.title)}
          description={t(room.description)}
          images={room.images}
          facts={[
            `${room.price} ${t('per_night')}`,
            t('breakfast_included'),
            room.size,
            ...room.facts.map((fact) => t(fact)),
          ]}
        />
      ))}
    </>
  );
}

export default Rooms;
