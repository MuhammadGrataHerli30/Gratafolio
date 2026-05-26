import './Gallery.css';
import foto from '../assets/sertif1.png';
import foto1 from '../assets/sertif2.png';
import project1 from '../assets/project1.png';
import project2 from '../assets/project2.png';
import project3 from '../assets/project3.png';

const Gallery = () => {
  // 1. Buat daftar sertifikat di dalam sebuah array objek
  const daftarSertifikat = [
    { id: 1, src: foto, alt: "Sertifikat 1" },
    { id: 2, src: foto1, alt: "Sertifikat 2" }, 
    { id: 3, alt:"Maaf dalam pencarian, karena laptop saya ke riset"}
  ];

  const daftarproyek = [
    { id: 1, src: project1, alt: "Project 1"},
    { id: 2, src: project2, alt: "Project 2"},
    { id: 3, src: project3, alt: "Project 3"},
  ]


  return (
    <section id="galeri" className="gallery">
      {/* --- BAGIAN GALERI PROYEK --- */}
      <div className="section-header">
        <h2>GALERI</h2>
        <div className="underline"></div>
        <p className="gallery-subtitle">Beberapa proyek dan kegiatan saya</p>
      </div>

      <div className="gallery-grid">
        {/* 2. Map dari array daftarSertifikat yang kita buat di atas */}
        {daftarproyek.map((proyek) => (
          <div key={proyek.id} className="gallery-card">
            <div className="gallery-placeholder">
              <img src={proyek.src} alt={proyek.alt} className="gallery-image" />
            </div>
          </div>
        ))}
      </div>

      {/* --- BAGIAN SERTIFIKAT --- */}
      <div className="section-header">
        <h2>My Sertifikat</h2>
        <div className="underline"></div> {/* Huruf 'x' typo di sini sudah dihapus */}
        <p className="gallery-subtitle">Ini Sertifikat Saya</p>
      </div>

      <div className="gallery-grid">
        {/* 2. Map dari array daftarSertifikat yang kita buat di atas */}
        {daftarSertifikat.map((sertif) => (
          <div key={sertif.id} className="gallery-card">
            <div className="gallery-placeholder">
              <img src={sertif.src} alt={sertif.alt} className="gallery-image" />
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
};

export default Gallery;