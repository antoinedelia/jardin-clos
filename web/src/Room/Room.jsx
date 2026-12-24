import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import PhotoSection from '../PhotoSection/PhotoSection';
import RoomCards from '../RoomCards/RoomCards';
import rooms from '../rooms';
import usePageLinks from '../usePageLinks';

// The page of one room: its id in rooms.js is the name of its page in pages.js
function Room() {
  const { t } = useTranslation();
  const { linkTo, pageName } = usePageLinks();
  const room = rooms.find(({ id }) => id === pageName);
  const otherRooms = rooms.filter(({ id }) => id !== pageName);

  return (
    <>
      <div className="page-title container">
        <Link to={linkTo('rooms')}>← {t('all_rooms')}</Link>
        <h1>{t(room.title)}</h1>
      </div>
      <PhotoSection
        description={t(room.description)}
        images={room.images}
        facts={[
          `${room.price} ${t('per_night')}`,
          t('breakfast_included'),
          room.size,
          ...room.facts.map((fact) => t(fact)),
          ...(room.extraBed ? [t('extra_bed_price', { price: room.extraBed })] : []),
        ]}
      />
      <section className="section container">
        <h2>{t('other_room')}</h2>
        <RoomCards rooms={otherRooms} />
      </section>
    </>
  );
}

export default Room;
