import './Skills.css';
import { useScrollAnimation } from './ScrollAnimation';

const Skills = () => {
  useScrollAnimation();
  
  const hardSkills = [
    { name: "HTML & CSS", percentage: 92, color: "#e44d26" },
    { name: "JavaScript", percentage: 78, color: "#f7df1e" },
    { name: "React", percentage: 75, color: "#61dafb" },
    { name: "Flutter", percentage: 68, color: "#02569b" },
    { name: "UI / UX Design", percentage: 70, color: "#ff6b6b" },
    { name: "Figma", percentage: 72, color: "#a259ff" }
  ];

  const softSkills = [
    { name: "Critical Thinking", desc: "Memecah masalah kompleks jadi solusi sederhana" },
    { name: "Team Collaboration", desc: "Bekerja sama dalam tim dengan komunikasi efektif" },
    { name: "Time Management", desc: "Mengatur prioritas dan deadline dengan baik" },
    { name: "Creative Problem Solving", desc: "Menciptakan solusi inovatif di luar kebiasaan" },
    { name: "Active Listening", desc: "Mendengar dan memahami kebutuhan orang lain" },
    { name: "Growth Mindset", desc: "Terbuka terhadap kritik dan haus belajar hal baru" }
  ];

  return (
    <section id="keahlian" className="skills">
      <div className="section-header">
        <h2>KEAHLIAN</h2>
        <div className="underline"></div>
        <p className="section-subtitle">Apa yang bisa saya lakukan</p>
      </div>

      <div className="skills-content">
        {/* Hard Skills */}
        <div className="hard-skills">
          <h3>TECHNICAL SKILLS</h3>
          <div className="skills-cards">
            {hardSkills.map((skill, index) => (
              <div key={index} className="skill-card-hover animate-on-scroll">
                <div className="skill-header">
                  <span className="skill-name" style={{ borderLeftColor: skill.color }}>
                    {skill.name}
                  </span>
                  <span className="skill-percent" style={{ color: skill.color }}>
                    {skill.percentage}%
                  </span>
                </div>
                <div className="progress-ring">
                  <div className="progress-bar-fill">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${skill.percentage}%`,
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}cc)`
                      }}
                    >
                      <span className="progress-glow"></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="soft-skills">
          <h3>SOFT SKILLS</h3>
          <div className="soft-skills-grid-new">
            {softSkills.map((skill, index) => (
              <div key={index} className="soft-card animate-on-scroll">
                <div className="soft-info">
                  <h4>{skill.name}</h4>
                  <p>{skill.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quotes / Motto */}
      <div className="skill-quote animate-on-scroll">
        <span className="quote-icon">"</span>
        <p>Kode yang baik adalah kode yang bisa dipahami oleh manusia</p>
        <span className="quote-icon">"</span>
      </div>
    </section>
  );
};

export default Skills;