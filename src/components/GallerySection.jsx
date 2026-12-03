import aboutMiningImg from '../assets/about-mining.jpg';

const GALLERY_ITEMS = [
  {
    caption: 'Open-Pit Mining Operations',
    image: aboutMiningImg,
  },
  {
    caption: 'Heavy Mining Haulage Fleet',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Mining Site Excavation',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Infrastructure & Site Preparation',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Mineral Processing & Material Handling',
    image:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'South African Mining Landscape',
    image: aboutMiningImg,
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="section section--offwhite">
      <div className="section__container">
        <div className="section__header section__header--center">
          <div className="section__eyebrow">
            <span className="section__eyebrow-bar" aria-hidden="true" />
            <span>Project Gallery</span>
          </div>
          <h2 className="section__title">Mining Operations &amp; Fleet</h2>
          <p className="section__subtitle">
            A visual overview of open-pit mining environments, heavy
            machinery, and field operations.
          </p>
        </div>

        <div className="gallery__grid">
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.caption} className="gallery__item">
              <img
                src={item.image}
                alt={item.caption}
                className="gallery__img"
                loading="lazy"
              />
              <figcaption className="gallery__caption">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
