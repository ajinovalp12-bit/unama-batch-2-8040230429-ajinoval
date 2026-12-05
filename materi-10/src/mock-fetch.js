
// MOCK FETCH - MATERI 10

async function mockFetch(url) {
    console.log(`Mengirim request ke: ${url}`);

    // Simulasi gangguan jaringan
    if (url.includes('/network-error')) {
        throw new Error('Simulasi gangguan jaringan.');
    }

    // Mengambil ID dari URL
    const id = Number(url.split('/').pop());

    // Simulasi pengguna tidak ditemukan
    if (id === 9999) {
        return {
            ok: false,
            status: 404,
            async json() {
                return {
                    message: 'Pengguna tidak ditemukan.',
                };
            },
        };
    }

    // Simulasi data pengguna berhasil
    if (id === 1) {
        return {
            ok: true,
            status: 200,
            async json() {
                return {
                    id: 1,
                    name: 'Leanne Graham',
                    email: 'Sincere@april.biz',
                };
            },
        };
    }

    // ID lain dianggap tidak ditemukan
    return {
        ok: false,
        status: 404,
        async json() {
            return {
                message: 'Pengguna tidak ditemukan.',
            };
        },
    };
}

module.exports = mockFetch;
