import './Education.css';

const educationData = [
  {
    period: "2015 – 2021",
    school: "Sekolah Dasar Negeri",
    name: "SDN Cisarua 01 · Bogor, Indonesia",
    description: "Menjadi anak yang selalu di andalkan di kelas dan menjadi siswa yang tangguh dalam menghadapi tantangan akademis."
  },
  {
    period: "2022 – 2024",
    school: "Sekolah Menengah Pertama Negeri",
    name: "SMPN Cisarua 01 · Bogor, Indonesia",
    description: "Di mana saya mulai belajar dengan hal yang baru dan menemukan ketertarikan dalam bidang segi teknologi"
  },
  {
    period: "2025 – SEKARANG",
    school: "Sekolah Menengah Kejuruan",
    name: "SMK Wikrama Bogor · Bogor, Indonesia",
    description: "Mendalami ilmu pemrograman dan mengasah keterampilan menjadi pengembang perangkat lunak."
  }
];

const Education = () => {
  return (
    <section id="pendidikan" className="education">
      <div className="section-header">
        <h2>PENDIDIKAN</h2>
        <div className="underline"></div>
      </div>

      <div className="timeline">
        {educationData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-period">{item.period}</div>
              <h3>{item.school}</h3>
              <h4>{item.name}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;