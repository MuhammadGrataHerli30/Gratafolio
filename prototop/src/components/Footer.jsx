import './Footer.css';

const Footer = () => {
  return (
    <footer id="kontak" className="footer">
      <div className="footer-content">
        <div className="footer-info">
          <h3>Muhammad Grata Herli</h3>
          <p>Pengembang Perangkat Lunak | Pelajar SMK</p>
        </div>
        
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#profil">Profil</a>
          <a href="#keahlian">Keahlian</a>
          <a href="#pendidikan">Pendidikan</a>
          <a href="#galeri">Galeri</a>
        </div>

        <div className="footer-social">
          <a href="#" className="social-icon">📧</a>
          <a href="#" className="social-icon">📱</a>
          <a href="#" className="social-icon">📷</a>
          <a href="#" className="social-icon">🐙</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Muhammad Grata Herli. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;