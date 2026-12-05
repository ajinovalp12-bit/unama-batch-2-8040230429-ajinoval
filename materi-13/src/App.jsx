import { useState, useRef, useMemo, useCallback } from 'react';
import TaskRow from './components/TaskRow';
import './App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [judul, setJudul] = useState('');
    const [pencarian, setPencarian] = useState('');

    const inputRef = useRef(null);
    const nextId = useRef(1);

    const hasilPencarian = useMemo(() => {
        const kataKunci = pencarian.trim().toLowerCase();

        if (kataKunci === '') {
            return tasks;
        }

        return tasks.filter((task) =>
            task.judul.toLowerCase().includes(kataKunci)
        );
    }, [tasks, pencarian]);

    const tambahTugas = (event) => {
        event.preventDefault();

        const judulBersih = judul.trim();

        if (judulBersih === '') {
            inputRef.current?.focus();
            return;
        }

        const tugasBaru = {
            id: nextId.current++,
            judul: judulBersih,
            selesai: false,
        };

        setTasks((daftarLama) => [...daftarLama, tugasBaru]);
        setJudul('');
        inputRef.current?.focus();
    };

    const tambahTigaContoh = () => {
        const contohTugas = [
            'Belajar React Hooks',
            'Latihan DOM',
            'Mengerjakan tugas JavaScript',
        ];

        contohTugas.forEach((namaTugas) => {
            const tugasBaru = {
                id: nextId.current++,
                judul: namaTugas,
                selesai: false,
            };

            setTasks((daftarLama) => [...daftarLama, tugasBaru]);
        });
    };

    const ubahStatus = useCallback((id) => {
        setTasks((daftarLama) =>
            daftarLama.map((task) =>
                task.id === id
                    ? { ...task, selesai: !task.selesai }
                    : task
            )
        );
    }, []);

    const totalSelesai = tasks.filter((task) => task.selesai).length;

    return (
        <main className="app-container">
            <header className="app-header">
                <span className="eyebrow">RUANG BELAJAR</span>
                <h1>Pengelola Tugas</h1>
                <p>Catat, cari, dan selesaikan tugas belajarmu.</p>
            </header>

            <section className="task-panel">
                <form className="task-form" onSubmit={tambahTugas}>
                    <label htmlFor="judul-tugas">Tugas baru</label>

                    <div className="input-group">
                        <input
                            ref={inputRef}
                            id="judul-tugas"
                            type="text"
                            placeholder="Contoh: Belajar React Hooks"
                            value={judul}
                            onChange={(event) => setJudul(event.target.value)}
                        />

                        <button type="submit" className="primary-button">
                            Tambah
                        </button>
                    </div>
                </form>

                <button
                    type="button"
                    className="sample-button"
                    onClick={tambahTigaContoh}
                >
                    + Tambah 3 contoh
                </button>

                <div className="task-summary">
                    <span>{tasks.length} tugas</span>
                    <span>{totalSelesai} selesai</span>
                </div>

                <div className="search-group">
                    <label htmlFor="pencarian">Cari tugas</label>
                    <input
                        id="pencarian"
                        type="search"
                        placeholder="Cari berdasarkan judul..."
                        value={pencarian}
                        onChange={(event) => setPencarian(event.target.value)}
                    />
                </div>

                {tasks.length === 0 ? (
                    <div className="empty-state">
                        <h2>Belum ada tugas</h2>
                        <p>Tambahkan tugas belajar pertamamu.</p>
                    </div>
                ) : hasilPencarian.length === 0 ? (
                    <div className="empty-state">
                        <h2>Tidak ada tugas yang cocok.</h2>
                        <p>Coba gunakan kata kunci pencarian lain.</p>
                    </div>
                ) : (
                    <>
                        <p className="result-info">
                            Filter menampilkan {hasilPencarian.length} hasil.
                        </p>

                        <ul className="task-list">
                            {hasilPencarian.map((task) => (
                                <TaskRow
                                    key={task.id}
                                    task={task}
                                    onToggle={ubahStatus}
                                />
                            ))}
                        </ul>
                    </>
                )}
            </section>

            <footer className="app-footer">
                Materi 13 — React Hooks dan Rendering
            </footer>
        </main>
    );
}

export default App;