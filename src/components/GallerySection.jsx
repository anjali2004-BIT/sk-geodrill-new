const GALLERY_ITEMS = [
  {
    caption: 'Surface Exploration Rig Setup',
    image:
      'https://images.unsplash.com/photo-1578319439584-104c94d37305?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Open-Pit Mining Operations',
    image:
      'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Geotechnical Field Investigation',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Heavy Drilling Equipment',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Infrastructure Site Preparation',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  },
  {
    caption: 'Industrial Engineering & Support',
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80',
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
          <h2 className="section__title">Field Operations &amp; Equipment</h2>
          <p className="section__subtitle">
            A visual overview of drilling environments, industrial machinery,
            and field operations.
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
