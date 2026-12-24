import { useTranslation } from 'react-i18next';
import RoomCards from '../RoomCards/RoomCards';
import rooms from '../rooms';

function Rooms() {
  const { t } = useTranslation();

  return (
    <>
      <div className="page-title container">
        <h1>{t('heading_rooms')}</h1>
        <p className="intro">{t('rooms_intro')}</p>
      </div>
      <section className="section container">
        <RoomCards rooms={rooms} heading="h2" />
      </section>
    </>
  );
}

export default Rooms;
