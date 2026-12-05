// Katalog produk kantin
const katalogProduk = [
    { id: 1, nama: 'Roti', harga: 20000, tersedia: true },
    { id: 2, nama: 'Susu', harga: 15000, tersedia: true },
    { id: 3, nama: 'Air Mineral', harga: 5000, tersedia: true },
    { id: 4, nama: 'Mie Instan', harga: 10000, tersedia: true },
    { id: 5, nama: 'Kopi', harga: 12000, tersedia: false },
];

// Menampilkan produk yang tersedia menggunakan filter()
const produkTersedia = katalogProduk.filter(
    (produk) => produk.tersedia
);

console.log('=== DAFTAR PRODUK KANTIN ===');

produkTersedia.forEach((produk) => {
    console.log(`${produk.nama} - Rp${produk.harga.toLocaleString('id-ID')}`);
});
// Keranjang belanja
const keranjang = [];

// Validasi jumlah pembelian
function validasiKuantitas(input) {
    const teks = String(input);

    if (teks.trim() === '') {
        throw new Error('Jumlah tidak boleh kosong.');
    }

    const jumlah = Number(teks);

    if (!Number.isFinite(jumlah) || !Number.isInteger(jumlah) || jumlah <= 0) {
        throw new Error('Jumlah harus berupa angka bulat lebih dari 0.');
    }

    return jumlah;
}

// Menambahkan produk ke keranjang menggunakan push()
function tambahKeKeranjang(idProduk, inputJumlah) {
    const produk = katalogProduk.find(
        (item) => item.id === idProduk
    );

    if (!produk || !produk.tersedia) {
        console.log('Produk tidak tersedia.');
        return;
    }

    try {
        const jumlah = validasiKuantitas(inputJumlah);

        keranjang.push({
            produk: produk,
            jumlah: String(jumlah),
        });

        console.log(`${produk.nama} berhasil ditambahkan ke keranjang.`);
    } catch (error) {
        console.log(`Gagal menambahkan produk: ${error.message}`);
    }
}

// Contoh transaksi
tambahKeKeranjang(1, '2'); // Roti 2 buah
tambahKeKeranjang(2, '1'); // Susu 1 buah
// Menghapus produk dari keranjang menggunakan splice()
function hapusDariKeranjang(idProduk) {
    const index = keranjang.findIndex(
        (item) => item.produk.id === idProduk
    );

    if (index === -1) {
        console.log('Produk tidak ditemukan di keranjang.');
        return;
    }

    const produkDihapus = keranjang[index].produk.nama;

    keranjang.splice(index, 1);

    console.log(`${produkDihapus} berhasil dihapus dari keranjang.`);
}
// Menghitung subtotal setiap produk menggunakan map()
function hitungTransaksi(anggota) {
    const detailBelanja = keranjang.map((item) => {
        const jumlah = Number(item.jumlah);

        return {
            nama: item.produk.nama,
            harga: item.produk.harga,
            jumlah: jumlah,
            subtotal: item.produk.harga * jumlah,
        };
    });

    // Menghitung subtotal seluruh belanja menggunakan reduce()
    const subtotal = detailBelanja.reduce(
        (total, item) => total + item.subtotal,
        0
    );

    // Menghitung diskon untuk anggota
    let diskon = 0;

    if (anggota && subtotal >= 50000) {
        diskon = subtotal * 0.10;
    }

    const totalBayar = subtotal - diskon;

    return {
        detailBelanja,
        subtotal,
        diskon,
        totalBayar,
    };
}
// Mencetak struk belanja menggunakan perulangan
function cetakStruk(hasilTransaksi, statusAnggota) {
    const formatRupiah = (angka) =>
        `Rp${angka.toLocaleString('id-ID')}`;

    console.log('\n========== STRUK KANTIN ==========');

    console.log(`Status pelanggan: ${statusAnggota ? 'Anggota' : 'Nonanggota'}`);
    console.log('----------------------------------');

    for (const item of hasilTransaksi.detailBelanja) {
        console.log(
            `${item.nama} (${item.jumlah} x ${formatRupiah(item.harga)})`
        );
        console.log(`Subtotal: ${formatRupiah(item.subtotal)}`);
    }

    console.log('----------------------------------');
    console.log(`Subtotal  : ${formatRupiah(hasilTransaksi.subtotal)}`);
    console.log(`Diskon    : ${formatRupiah(hasilTransaksi.diskon)}`);
    console.log(`Total Bayar: ${formatRupiah(hasilTransaksi.totalBayar)}`);
    console.log('==================================\n');
}
// ========================================
// PENGUJIAN TRANSAKSI
// ========================================

// 1. Transaksi pelanggan anggota
console.log('\n>>> TES 1: PELANGGAN ANGGOTA');
const transaksiAnggota = hitungTransaksi(true);
cetakStruk(transaksiAnggota, true);

// 2. Transaksi pelanggan nonanggota
console.log('\n>>> TES 2: PELANGGAN NONANGGOTA');
const transaksiNonanggota = hitungTransaksi(false);
cetakStruk(transaksiNonanggota, false);

// 3. Menghapus susu dari keranjang
console.log('\n>>> TES 3: MENGHAPUS SUSU');
hapusDariKeranjang(2);

const transaksiSetelahHapus = hitungTransaksi(true);
cetakStruk(transaksiSetelahHapus, true);

// 4. Menguji jumlah pembelian yang tidak valid
console.log('\n>>> TES 4: VALIDASI JUMLAH');

const jumlahTidakValid = ['', 'abc', '0', '-1', '1.5'];

for (const input of jumlahTidakValid) {
    try {
        validasiKuantitas(input);
        console.log(`Input "${input}" diterima.`);
    } catch (error) {
        console.log(`Input "${input}" ditolak: ${error.message}`);
    }
}