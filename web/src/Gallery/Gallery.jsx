import './Gallery.css';
import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';

// One large photo, two beside it, and the others in a row below
function Gallery({ images }) {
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
          <button key={img} type="button" className="gallery-item" onClick={() => openAt(position)}>
            <img src={img} alt={title} loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox
        open={open}
        index={index}
        close={() => setOpen(false)}
        slides={images.map(({ img, title }) => ({ src: img, title }))}
        plugins={[Captions, Zoom, Fullscreen]}
      />
    </>
  );
}

export default Gallery;
