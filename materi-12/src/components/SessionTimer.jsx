import { useEffect, useState } from 'react';
import CustomButton from './CustomButton';

function SessionTimer() {
    const [detik, setDetik] = useState(0);
    const [aktif, setAktif] = useState(false);

    useEffect(() => {
        if (!aktif) {
            return;
        }

        const interval = setInterval(() => {
            setDetik((sebelumnya) => sebelumnya + 1);
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, [aktif]);

    function mulaiTimer() {
        setAktif(true);
    }

    function jedaTimer() {
        setAktif(false);
    }

    function resetTimer() {
        setAktif(false);
        setDetik(0);
    }

    const menit = Math.floor(detik / 60);
    const sisaDetik = detik % 60;

    const formatWaktu = `${String(menit).padStart(2, '0')}:${String(sisaDetik).padStart(2, '0')}`;

    return (
        <section className="timer-card">
            <h2>Timer Sesi Belajar</h2>

            <div className="timer-display">
                {formatWaktu}
            </div>

            <p className="timer-status">
                Status: {aktif ? 'Sedang berjalan' : 'Berhenti'}
            </p>

            <div className="timer-actions">
                <CustomButton onClick={mulaiTimer} disabled={aktif}>
                    Mulai
                </CustomButton>

                <CustomButton onClick={jedaTimer} disabled={!aktif}>
                    Jeda
                </CustomButton>

                <CustomButton onClick={resetTimer} className="button-reset">
                    Reset
                </CustomButton>
            </div>
        </section>
    );
}

export default SessionTimer;