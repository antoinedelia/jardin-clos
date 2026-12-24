import './RoomCards.css';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Photo from '../Photo/Photo';
import usePageLinks from '../usePageLinks';

function RoomCards({ rooms, heading: Heading = 'h3' }) {
  const { t } = useTranslation();
  const { linkTo } = usePageLinks();

  return (
    <div className="room-cards">
      {rooms.map((room) => (
        <Link key={room.id} id={room.id} className="room-card" to={linkTo(room.id)}>
          <div className="room-card-photo">
            <Photo img={room.images[0].img} sizes="(max-width: 599px) 100vw, 560px" alt="" loading="lazy" />
          </div>
          <Heading>{t(room.name)}</Heading>
          <p>{room.size} · {room.price} {t('per_night')} · {t('breakfast_included')}</p>
          <p>{room.facts.map((fact) => t(fact)).join(' · ')}</p>
        </Link>
      ))}
    </div>
  );
}

export default RoomCards;
