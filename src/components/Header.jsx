import { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon"></span> Graziee
      </div>
      
      <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={() => setIsMenuOpen(false)}>HOME</a></li>
        <li><a href="#profil" onClick={() => setIsMenuOpen(false)}>PROFIL</a></li>
        <li><a href="#keahlian" onClick={() => setIsMenuOpen(false)}>KEAHLIAN</a></li>
        <li><a href="#pendidikan" onClick={() => setIsMenuOpen(false)}>PENDIDIKAN</a></li>
        <li><a href="#galeri" onClick={() => setIsMenuOpen(false)}>GALERI</a></li>
        <li><a href="#kontak" onClick={() => setIsMenuOpen(false)}>KONTAK</a></li>
      </ul>
    </nav>
  );
};

export default Header;