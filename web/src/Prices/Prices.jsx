import './Prices.css';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import rooms from '../rooms';
import usePageLinks from '../usePageLinks';

function Prices() {
  const { t } = useTranslation();
  const { linkTo } = usePageLinks();

  return (
    <>
      <h1 className="page-title container">{t('prices')}</h1>
      <section className="section container">
        <div className="price-cards">
          {rooms.map((room) => (
            <article key={room.id} className="price-card">
              <h2>{t(room.name)}</h2>
              <p className="price"><strong>{room.price}</strong> {t('per_night')}</p>
              <ul>
                <li>{t('breakfast_included')}</li>
                <li>{room.size}</li>
                {room.extraBed && <li>{t('extra_bed')} : {room.extraBed}</li>}
              </ul>
              <Link to={`${linkTo('rooms')}#${room.id}`}>{t('see_room')}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <h2>{t('booking_conditions')}</h2>
        <ul className="conditions">
          <li><Trans i18nKey="check_in"><span className="bold">Les arrivées se font de 17:00 à 20:00.</span> Possibilité d'arriver plus tôt ou plus tard sur demande.</Trans></li>
          <li><Trans i18nKey="check_out"><span className="bold">Départ : 11 heures.</span> Vous pourrez bien sûr laisser vos bagages pour la journée ou profiter du salon en attendant votre départ.</Trans></li>
          <li><Trans i18nKey="accepted_payment">Paiements acceptés : <span className="bold">espèces</span>.</Trans></li>
          <li><Trans i18nKey="non_smoking">Le Jardin Clos est entièrement <span className="bold">non-fumeur</span>. Il est possible de fumer dans le jardin.</Trans></li>
          <li><span className="bold">{t('no_animals')}</span></li>
        </ul>
      </section>
    </>
  );
}

export default Prices;
