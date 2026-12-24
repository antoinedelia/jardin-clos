import './Home.css';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import Gallery from '../Gallery/Gallery';
import Photo from '../Photo/Photo';
import RoomCards from '../RoomCards/RoomCards';
import rooms from '../rooms';
import usePageLinks from '../usePageLinks';

import home1 from '../images/home/home-1.jpg?photo';
import home2 from '../images/home/home-2.jpg?photo';
import home3 from '../images/home/home-3.jpg?photo';
import home4 from '../images/home/home-4.jpg?photo';
import home5 from '../images/home/home-5.jpg?photo';
import home6 from '../images/home/home-6.jpg?photo';

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/Le+Jardin+Clos/@43.298872,1.4654126,17z/data=!4m10!3m9!1s0x12aedce987dee14d:0x6922e0c09f55f4ac!5m2!4m1!1i2!8m2!3d43.2988747!4d1.4675896!9m1!1b1';

const images = [
  { img: home5, title: 'photo_home_5' },
  { img: home1, title: 'photo_home_1' },
  { img: home6, title: 'photo_home_6' },
  { img: home2, title: 'photo_home_2' },
  { img: home3, title: 'photo_home_3' },
  { img: home4, title: 'photo_home_4' },
];

const reviews = [
  { text: 'review_1', author: 'Carola G.' },
  { text: 'review_2', author: 'Corinne F.' },
  { text: 'review_3', author: 'Karine L.' },
];

function Home() {
  const { t } = useTranslation();
  const { linkTo } = usePageLinks();

  return (
    <>
      <div className="container">
        <section className="hero">
          <Photo img={home4} sizes="(max-width: 599px) 700px, 1200px" alt="" fetchPriority="high" />
          <div className="hero-content">
            <h1>
              <span className="hero-name">{t('jardin_clos')}</span>{' '}
              <span className="hero-tagline">{t('tagline')}</span>
            </h1>
            <div className="hero-actions">
              <Button variant="contained" component={Link} to={linkTo('contact')}>{t('book_button')}</Button>
              <Button className="hero-secondary" component={Link} to={linkTo('rooms')}>{t('see_rooms')}</Button>
            </div>
          </div>
        </section>
      </div>

      <section className="section container welcome">
        <h2>{t('welcome')}</h2>
        <div className="prose">
          <p>{t('description')}</p>
          <p className="allow-breaklines">{t('description_2')}</p>
        </div>
      </section>

      <section className="section container">
        <h2>{t('rooms')}</h2>
        <RoomCards rooms={rooms} />
      </section>

      <section className="section container">
        <h2>{t('photos')}</h2>
        <div className="home-gallery">
          <Gallery images={images} />
        </div>
      </section>

      <section className="section container">
        <div className="reviews-header">
          <h2>{t('reviews')}</h2>
          <a target="_blank" rel="noopener noreferrer" href={GOOGLE_REVIEWS_URL}>
            <Rating value={5} readOnly />
            {t('google_reviews')}
          </a>
        </div>
        <div className="reviews">
          {reviews.map(({ text, author }) => (
            <figure key={author} className="review">
              <blockquote>{t(text)}</blockquote>
              <figcaption>{author}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
