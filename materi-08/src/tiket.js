
// ==========================================
// MATERI 08 - PENGHITUNG TIKET WORKSHOP
// Function, Scope, Hoisting, Closure, dan This
// ==========================================

// 1. FUNCTION DECLARATION DAN CLOSURE
function buatSesi(namaSesi, kuotaAwal) {
    // Scope lokal: kuota hanya dapat diakses melalui closure
    let kuota = kuotaAwal;

    return {
        nama: namaSesi,

        // Method biasa menggunakan this
        tampilkanNama() {
            return this.nama;
        },

        // Memesan tiket
        pesan(jumlah) {
            if (!validasiJumlah(jumlah)) {
                console.log(
                    `Pemesanan ${namaSesi} ditolak: jumlah harus bilangan bulat positif.`
                );
                return false;
            }

            if (jumlah > kuota) {
                console.log(
                    `Pemesanan ${namaSesi} ditolak: kuota tidak mencukupi.`
                );
                return false;
            }

            kuota -= jumlah;

            console.log(
                `${jumlah} tiket ${namaSesi} berhasil dipesan.`
            );
            return true;
        },

        // Melihat sisa kuota melalui closure
        lihatSisa() {
            return kuota;
        },
    };
}

// 2. FUNCTION EXPRESSION UNTUK VALIDASI
const validasiJumlah = function (jumlah) {
    return Number.isInteger(jumlah) && jumlah > 0;
};

// 3. ARROW FUNCTION UNTUK FORMAT RINGKASAN
const formatRingkasan = (sesi) => {
    return `${sesi.tampilkanNama()} | Sisa kuota: ${sesi.lihatSisa()} tiket`;
};

// 4. MEMBUAT DUA SESI INDEPENDEN
const sesiA = buatSesi('Sesi A', 5);
const sesiB = buatSesi('Sesi B', 3);

// 5. PENGUJIAN PEMESANAN TIKET
console.log('========== PENGHITUNG TIKET WORKSHOP ==========');

console.log('\n--- TES 1: PEMESANAN SESI A ---');

console.log('Nama:', sesiA.tampilkanNama());
sesiA.pesan(2);

console.log('\nRingkasan setelah pemesanan:');
console.log(formatRingkasan(sesiA));
console.log(formatRingkasan(sesiB));

// 6. MENGUJI PEMESANAN MELEBIHI KUOTA
console.log('\n--- TES 2: PEMESANAN MELEBIHI KUOTA ---');

sesiA.pesan(4);

console.log('Sisa kuota A:', sesiA.lihatSisa());

// 7. MENGUJI JUMLAH TIDAK VALID
console.log('\n--- TES 3: VALIDASI JUMLAH ---');

sesiA.pesan(0);
sesiA.pesan(1.5);

// 8. DEMO HOISTING
console.log('\n--- TES 4: DEMO HOISTING ---');

{
    // Function declaration dapat dipanggil sebelum deklarasi
    console.log('Declaration sebelum deklarasi:');
    console.log(salamDeclaration());

    function salamDeclaration() {
        return 'Function declaration berhasil dipanggil.';
    }

    // Function expression const belum dapat dipanggil
    console.log('\nFunction expression sebelum deklarasi:');

    try {
        console.log(salamExpression());
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }

    const salamExpression = function () {
        return 'Function expression berhasil dipanggil.';
    };

    console.log('\nFunction expression setelah deklarasi:');
    console.log(salamExpression());
}

// 9. RINGKASAN AKHIR
console.log('\n--- RINGKASAN AKHIR KUOTA ---');
console.log(formatRingkasan(sesiA));
console.log(formatRingkasan(sesiB));

console.log('\n==============================================');
