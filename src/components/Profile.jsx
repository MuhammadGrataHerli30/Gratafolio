import './Profile.css';

const Profile = () => {
    return (
        <section id="profil" className="profile">
            <div className="section-header">
                <h2>PROFIL</h2>
                <div className="underline"></div>
            </div>

            <div className="profile-content">
                <div className="profile-info">
                    <h3>INFORMASI PRIBADI</h3>
                    <div className="info-grid">
                        <div className="info-item">
                            <span className="info-label">Nama Lengkap:</span>
                            <span className="info-value">Muhammad Grata Herli</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Tempat, Tgl Lahir:</span>
                            <span className="info-value">Bogor, 9 Desember 2008</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Jenis Kelamin:</span>
                            <span className="info-value">Laki-laki</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Kewarganegaraan:</span>
                            <span className="info-value">Indonesia</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Agama:</span>
                            <span className="info-value">Islam</span>
                        </div>
                    </div>

                    <h3>KONTAK & MEDIA SOSIAL</h3>
                    <div className="contact-list">
                        <div className="contact-item">📧 MuhammadGrataHerli@gmail.com</div>
                        <div className="contact-item">📱 +62 85880203189</div>
                        <div className="contact-item">📷 @ellgrato</div>
                    </div>
                </div>

                <div className="about-me">
                    <h3>TENTANG SAYA</h3>
                    <p>
                        Nama gue <strong>Muhammad Grata Herli</strong>. Keseharian gue sekarang duduk di bangku SMK jurusan
                        Pengembangan Perangkat Lunak. Buat gue, ngoding tuh bukan cuma ngetik baris-baris perintah doang —
                        tapi kayak seni nyusun logika biar bisa ngomong sama mesin.
                    </p>
                    <p>
                        Gue percaya setiap website punya ceritanya masing-masing. Tugas seorang developer tuh
                        nerjemahin ide jadi pengalaman digital yang berasa. Gue terus belajar, cobain hal-hal baru,
                        dan nyusun alur. Bukan buat jadi yang paling hebat, tapi buat jadi versi terbaik dari diri gue sendiri.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Profile;