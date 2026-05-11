import './Gallery.css';

const Gallery = () => {
  return (
    <section id="galeri" className="gallery">
      <div className="section-header">
        <h2>GALERI</h2>
        <div className="underline"></div>
        <p className="gallery-subtitle">Beberapa proyek dan kegiatan saya</p>
      </div>

      <div className="gallery-grid">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="gallery-card">
            <div className="gallery-placeholder">
              <span className="gallery-icon">📸</span>
              <p>Project {item}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;