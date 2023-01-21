import './Home.css';
import { useTranslation } from 'react-i18next';
import MainLayout from '../MainLayout/MainLayout';
import Rating from '@mui/material/Rating';
import Avatar from '@mui/material/Avatar';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';

function Home() {
  const { t } = useTranslation();

  function stringToColor(string) {
    let hash = 0;
    let i;

    /* eslint-disable no-bitwise */
    for (i = 0; i < string.length; i += 1) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = '#';

    for (i = 0; i < 3; i += 1) {
      const value = (hash >> (i * 8)) & 0xff;
      color += `00${value.toString(16)}`.slice(-2);
    }
    /* eslint-enable no-bitwise */

    return color;
  }

  function stringAvatar(name) {
    return {
      sx: {
        bgcolor: stringToColor(name),
      },
      children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
    };
  }

  return (
    <MainLayout>
      <div className="Home">
        <h1 className='siteTitle'>{t("jardin_clos")}</h1>
        <h2>{t("welcome")}</h2>
        <p className='left'>{t("description")}</p>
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
      <Divider />
      <div>
        <h2>Reviews</h2>
        <a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/place/Le+Jardin+Clos/@43.298872,1.4654126,17z/data=!4m10!3m9!1s0x12aedce987dee14d:0x6922e0c09f55f4ac!5m2!4m1!1i2!8m2!3d43.2988747!4d1.4675896!9m1!1b1">
          <Rating name="read-only" value={5} readOnly />
        </a>
        <CardHeader
          avatar={<Avatar alt="Carola Garnier" {...stringAvatar('Carola Garnier')} />}
          title='"Petit coin de paradis."'
        />
        <CardHeader
          avatar={<Avatar alt="Corinne Fourel" {...stringAvatar('Corinne Fourel')} />}
          title='"Je recommande vivement cette maison d&apos;hôtes."'
        />
        <CardHeader
          avatar={<Avatar alt="Karine Lacoste" {...stringAvatar('Karine Lacoste')} />}
          title='"Un grand merci aux hôtes. Nous avons passé un excellent séjour. Au plaisir !"'
        />
      </div>
    </MainLayout>
  );
}

export default Home;
