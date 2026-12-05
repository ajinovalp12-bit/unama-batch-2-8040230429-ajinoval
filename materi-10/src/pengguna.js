
const mockFetch = require('./mock-fetch');

// ==========================================
// 1. DEMO CALLBACK DENGAN SETTIMEOUT
// ==========================================

function demoCallback() {
    console.log('\n========== DEMO CALLBACK ==========');

    console.log('1. Program dimulai');

    setTimeout(() => {
        console.log('3. Callback dijalankan setelah 1 detik');
    }, 1000);

    console.log('2. Program melanjutkan proses');
}

// ==========================================
// 2. DEMO PROMISE
// ==========================================

function demoPromise(mode = 'resolve') {
    console.log('\n========== DEMO PROMISE ==========');

    const janji = new Promise((resolve, reject) => {
        if (mode === 'resolve') {
            resolve('Promise berhasil dijalankan.');
        } else {
            reject(new Error('Promise gagal dijalankan.'));
        }
    });

    janji
        .then((hasil) => {
            console.log('Berhasil:', hasil);
        })
        .catch((error) => {
            console.log('Gagal:', error.message);
        })
        .finally(() => {
            console.log('Demo Promise selesai.');
        });
}

// ==========================================
// 3. PENCARIAN PENGGUNA ASYNC/AWAIT
// ==========================================

async function cariPengguna(id, mode) {
    console.log('\n========== PENCARIAN PENGGUNA ==========');
    console.log('ID yang diminta:', id);

    try {
        // Validasi ID sebelum request
        if (!Number.isInteger(id) || id <= 0) {
            console.log('Input tidak valid. ID harus berupa integer positif.');
            return;
        }

        let url = `https://api.example.com/users/${id}`;

        // Mode khusus untuk simulasi gangguan jaringan
        if (mode === 'reject') {
            url = 'https://api.example.com/network-error';
        }

        // Mengirim request menggunakan mock fetch
        const response = await mockFetch(url);

        // Memeriksa status response
        if (!response.ok) {
            if (response.status === 404) {
                console.log('Pengguna tidak ditemukan (404).');
                return;
            }

            throw new Error(`Request gagal dengan status ${response.status}.`);
        }

        // Mengambil data JSON
        const pengguna = await response.json();

        console.log('Pengguna berhasil ditemukan!');
        console.log('Nama  :', pengguna.name);
        console.log('Email :', pengguna.email);

    } catch (error) {
        console.log('Terjadi gangguan request:', error.message);

    } finally {
        console.log('Proses pencarian selesai.');
    }
}

// ==========================================
// 4. MEMBACA ARGUMEN TERMINAL
// ==========================================

const argumenId = process.argv[2];
const mode = process.argv[3];

const id = Number(argumenId);

// Menjalankan seluruh demo
demoCallback();
demoPromise('resolve');
demoPromise('reject');

// Menjalankan pencarian pengguna
cariPengguna(id, mode);
