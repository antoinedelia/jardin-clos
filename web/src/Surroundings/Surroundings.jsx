import './Surroundings.css';
import { useTranslation } from 'react-i18next';

const places = [
  {
    title: 'toulouse',
    text: 'surroundings_toulouse',
    img: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Toulouse_Capitole_Night_Wikimedia_Commons.jpg',
    caption: 'Place du Capitole - Toulouse',
  },
  {
    title: 'canal',
    text: 'surroundings_canal',
    img: 'https://frankrijkpuur.nl/wp-content/uploads/2015/06/parcourir-le-canal-du-midi.jpg',
    caption: 'Canal du midi',
  },
  {
    title: 'carcassonne',
    text: 'surroundings_carcassonne',
    img: 'https://3.bp.blogspot.com/-xlU_Y7Ydb4g/V4ZeWJADagI/AAAAAAAABI0/D8YOrHuS-uA6_4fES2R2LzVuG1dWbQKpwCLcB/s1600/carcassonne-franc%25CC%25A7a.jpg',
    caption: 'Cité de Carcassonne',
  },
];

function Surroundings() {
  const { t } = useTranslation();

  return (
    <>
      <div className="page-title container">
        <h1>{t('surroundings')}</h1>
        <p className="intro">{t('surroundings_intro')}</p>
      </div>
      {places.map(({ title, text, img, caption }) => (
        <section key={title} className="section container place">
          <figure>
            <img src={img} alt={caption} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
          <div>
            <h2>{t(title)}</h2>
            <p className="allow-breaklines">{t(text)}</p>
          </div>
        </section>
      ))}
    </>
  );
}

export default Surroundings;
