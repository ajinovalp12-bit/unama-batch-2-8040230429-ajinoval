import { useState } from 'react';
import Greeting from './components/Greeting';
import MentorCard from './components/MentorCard';
import SessionTimer from './components/SessionTimer';
import './App.css';

function App() {
    const [tampilkanTimer, setTampilkanTimer] = useState(true);

    const daftarMentor = [
        {
            id: 1,
            nama: 'Andi Pratama',
            keahlian: 'Frontend Development',
            pengalaman: '5 Tahun',
            warna: '#4f46e5',
        },
        {
            id: 2,
            nama: 'Siti Rahma',
            keahlian: 'UI/UX Design',
            pengalaman: '4 Tahun',
            warna: '#059669',
        },
    ];

    return (
        <main className="app-container">
            <Greeting nama="Aji" />

            <section className="mentor-section">
                <h2>Profil Mentor</h2>

                <div className="mentor-list">
                    {daftarMentor.map((mentor) => (
                        <MentorCard
                            key={mentor.id}
                            {...mentor}
                        />
                    ))}
                </div>
            </section>

            <section className="session-section">
                <div className="session-header">
                    <h2>Sesi Belajar</h2>

                    <button
                        className="toggle-button"
                        onClick={() => setTampilkanTimer((sebelumnya) => !sebelumnya)}
                    >
                        {tampilkanTimer ? 'Sembunyikan Timer' : 'Tampilkan Timer'}
                    </button>
                </div>

                {tampilkanTimer && <SessionTimer />}
            </section>

            <footer className="app-footer">
                Panel Sesi Belajar &copy; 2026
            </footer>
        </main>
    );
}

export default App;