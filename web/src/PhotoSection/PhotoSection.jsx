import './PhotoSection.css';
import Gallery from '../Gallery/Gallery';

// An optional title, its photos, and the text with optional key facts beside it
function PhotoSection({ id, title, description, images, facts }) {
  return (
    <section className="section container" id={id}>
      {title && <h2>{title}</h2>}
      <div className="photo-section-gallery">
        <Gallery images={images} />
      </div>
      <div className="photo-section-text">
        <p className="prose allow-breaklines">{description}</p>
        {facts && (
          <ul className="facts">
            {facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}

export default PhotoSection;
