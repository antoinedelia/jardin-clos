import './Gallery.css';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import Photo from '../Photo/Photo';

// One large photo, two beside it, and the others in a row below.
// The titles are translation keys.
function Gallery({ images }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  function openAt(position) {
    setIndex(position);
    setOpen(true);
  }

  return (
    <>
      <div className="gallery" style={{ '--last-row-span': 12 / (images.length - 3) }}>
        {images.map(({ img, title }, position) => (
          <button key={title} type="button" className="gallery-item" onClick={() => openAt(position)}>
            <Photo
              img={img}
              sizes={`(max-width: 599px) ${position === 0 ? '100vw, 800px' : '50vw, 400px'}`}
              alt={t(title)}
              loading="lazy"
            />
          </button>
        ))}
      </div>
      <Lightbox
        open={open}
        index={index}
        close={() => setOpen(false)}
        slides={images.map(({ img, title }) => ({ src: img.src, title: t(title) }))}
        plugins={[Captions, Zoom, Fullscreen]}
      />
    </>
  );
}

export default Gallery;
