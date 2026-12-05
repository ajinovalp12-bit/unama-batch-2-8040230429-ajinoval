
// ==========================================
// MATERI 09 - PROTOTYPE DAN OOP
// PROYEK: PEMINJAMAN BUKU
// ==========================================

// 1. CLASS DASAR BUKU
class Buku {
    // Private field untuk status peminjaman
    #sedangDipinjam = false;

    constructor(kode, judul) {
        this.kode = kode;
        this.judul = judul;
    }

    // Private method untuk validasi perubahan status
    #validasiStatus(aksi) {
        if (aksi === 'pinjam' && this.#sedangDipinjam) {
            return false;
        }

        if (aksi === 'kembali' && !this.#sedangDipinjam) {
            return false;
        }

        return true;
    }

    // Method publik untuk meminjam buku
    pinjam() {
        if (!this.#validasiStatus('pinjam')) {
            console.log(`Gagal: "${this.judul}" sedang dipinjam.`);
            return false;
        }

        this.#sedangDipinjam = true;
        console.log(`Berhasil: "${this.judul}" berhasil dipinjam.`);
        return true;
    }

    // Method publik untuk mengembalikan buku
    kembalikan() {
        if (!this.#validasiStatus('kembali')) {
            console.log(`Gagal: "${this.judul}" belum dipinjam.`);
            return false;
        }

        this.#sedangDipinjam = false;
        console.log(`Berhasil: "${this.judul}" berhasil dikembalikan.`);
        return true;
    }

    // Method untuk menampilkan informasi buku
    tampilkanRingkasan() {
        return `Kode: ${this.kode} | Judul: ${this.judul} | Durasi pinjam: ${this.durasiPinjam()} hari`;
    }

    // Method yang akan dioverride oleh class turunan
    durasiPinjam() {
        return 0;
    }

    // Static method untuk validasi kode buku
    static validasiKode(kode) {
        return /^BK-\d{3}$/.test(kode);
    }
}

// 2. CLASS TURUNAN BUKU FISIK
class BukuFisik extends Buku {
    constructor(kode, judul) {
        super(kode, judul);
    }

    durasiPinjam() {
        return 7;
    }
}

// 3. CLASS TURUNAN BUKU DIGITAL
class BukuDigital extends Buku {
    constructor(kode, judul) {
        super(kode, judul);
    }

    durasiPinjam() {
        return 3;
    }
}

// 4. MEMBUAT INSTANCE BUKU
const bukuFisik1 = new BukuFisik('BK-001', 'Pemrograman JavaScript');
const bukuFisik2 = new BukuFisik('BK-002', 'Dasar Pemrograman');

const bukuDigital1 = new BukuDigital('BK-003', 'Belajar OOP JavaScript');

// 5. ARAY BUKU DAN POLYMORPHISM
const daftarBuku = [
    bukuFisik1,
    bukuDigital1,
];

// 6. PENGUJIAN PROGRAM
console.log('========== SISTEM PEMINJAMAN BUKU ==========');

// Pengujian validasi kode
console.log('\n--- TES 1: VALIDASI KODE BUKU ---');

console.log('BK-001:', Buku.validasiKode('BK-001') ? 'Valid' : 'Tidak valid');
console.log('ABC:', Buku.validasiKode('ABC') ? 'Valid' : 'Tidak valid');

// Pengujian pengembalian buku yang belum dipinjam
console.log('\n--- TES 2: PENGEMBALIAN BUKU ---');

bukuFisik1.kembalikan();

// Pengujian peminjaman dan peminjaman ganda
console.log('\n--- TES 3: PEMINJAMAN BUKU ---');

bukuFisik1.pinjam();
bukuFisik1.pinjam();

// Pengujian pengembalian dan peminjaman ulang
console.log('\n--- TES 4: PENGEMBALIAN DAN PEMINJAMAN ULANG ---');

bukuFisik1.kembalikan();
bukuFisik1.pinjam();

// Pengujian prototype
console.log('\n--- TES 5: PERBANDINGAN PROTOTYPE ---');

console.log(
    'Dua instance BukuFisik berbagi referensi method pinjam:',
    bukuFisik1.pinjam === bukuFisik2.pinjam
);

// Pengujian durasi peminjaman dan polymorphism
console.log('\n--- TES 6: RINGKASAN DAFTAR BUKU ---');

for (const buku of daftarBuku) {
    console.log(buku.tampilkanRingkasan());
}

console.log('\n=============================================');
