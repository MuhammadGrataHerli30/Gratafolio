import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-greeting">Hallo,Saya</span>
          <h1 className="hero-name">Muhammad Grata <br />Herli</h1>
          <p className="hero-role">Pengembang Perangkat Lunak | Pelajar SMK</p>
        </div>
        
        <div className="hero-illustration">
          <div className="cat-container">
            {/* Kucing Hitam Putih Besar */}
            <div className="cat-big">
              <div className="cat-shadow"></div>
              
              {/* Badan Kucing */}
              <div className="cat-body">
                {/* Ekor */}
                <div className="cat-tail">
                  <div className="tail-part1"></div>
                  <div className="tail-part2"></div>
                </div>
                
                {/* Kaki Belakang */}
                <div className="leg back-leg left">
                  <div className="paw"></div>
                </div>
                <div className="leg back-leg right">
                  <div className="paw"></div>
                </div>
                
                {/* Badan */}
                <div className="cat-torso">
                  <div className="torso-pattern"></div>
                </div>
                
                {/* Kaki Depan */}
                <div className="leg front-leg left">
                  <div className="paw"></div>
                </div>
                <div className="leg front-leg right">
                  <div className="paw"></div>
                </div>
                
                {/* Kepala */}
                <div className="cat-head">
                  {/* Telinga */}
                  <div className="ear left">
                    <div className="ear-inner"></div>
                  </div>
                  <div className="ear right">
                    <div className="ear-inner"></div>
                  </div>
                  
                  {/* Wajah */}
                  <div className="cat-face">
                    {/* Mata */}
                    <div className="eyes">
                      <div className="eye left-eye">
                        <div className="eye-white"></div>
                        <div className="eye-pupil"></div>
                        <div className="eye-sparkle"></div>
                      </div>
                      <div className="eye right-eye">
                        <div className="eye-white"></div>
                        <div className="eye-pupil"></div>
                        <div className="eye-sparkle"></div>
                      </div>
                    </div>
                    
                    {/* Hidung */}
                    <div className="nose"></div>
                    
                    {/* Mulut */}
                    <div className="mouth">
                      <div className="mouth-line"></div>
                      <div className="mouth-smile left"></div>
                      <div className="mouth-smile right"></div>
                    </div>
                    
                    {/* Kumis */}
                    <div className="whiskers">
                      <div className="whisker w1"></div>
                      <div className="whisker w2"></div>
                      <div className="whisker w3"></div>
                      <div className="whisker w4"></div>
                      <div className="whisker w5"></div>
                      <div className="whisker w6"></div>
                    </div>
                    
                    {/* Pola wajah hitam putih */}
                    <div className="face-pattern"></div>
                  </div>
                </div>
              </div>
              
              {/* Bola mainan */}
              <div className="toy-ball">
                <div className="ball"></div>
                <div className="ball-string"></div>
              </div>
              
              {/* Hati yang keluar */}
              <div className="hearts">
                <div className="heart">❤️</div>
                <div className="heart">💕</div>
                <div className="heart">💖</div>
              </div>
            </div>
          </div>
          
          <div className="floating-elements">
            <span className="float-1">✨</span>
            <span className="float-2">⭐</span>
            <span className="float-3">💻</span>
            <span className="float-4">🎨</span>
            <span className="float-5">🚀</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;