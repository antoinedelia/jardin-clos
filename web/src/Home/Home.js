import './Home.css';
import { useTranslation } from 'react-i18next';
import MainLayout from '../MainLayout/MainLayout';

function Home() {
  const { t } = useTranslation();

  return (
    <MainLayout>
      <div className="Home">
        <h1 className='siteTitle'>{t("jardin_clos")}</h1>
        <h2>{t("welcome")}</h2>
        <p>{t("description")}</p>
        <div className="card">
          <h2>Room 1</h2>
          <img src="room1.jpg" alt="Room 1" />
          <p>Our standard room, equipped with a comfortable double bed, flat-screen TV, and private bathroom.</p>
        </div>
        <div className="card">
          <h2>Room 2</h2>
          <img src="room2.jpg" alt="Room 2" />
          <p>Our deluxe room, featuring a king-size bed, balcony, and en-suite bathroom with a spa bath.</p>
        </div>
      </div>
    </MainLayout>
  );
}

export default Home;
