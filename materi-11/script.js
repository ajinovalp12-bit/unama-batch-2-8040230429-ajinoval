// 1. Memilih elemen HTML
const formChecklist = document.querySelector('#form-checklist');
const inputItem = document.querySelector('#input-item');
const daftarChecklist = document.querySelector('#daftar-checklist');
const jumlahAktif = document.querySelector('#jumlah-aktif');
const pesanKosong = document.querySelector('#pesan-kosong');

// 2. Memperbarui jumlah item aktif dan pesan kosong
function perbaruiTampilan() {
    const semuaItem = daftarChecklist.querySelectorAll('.item-checklist');

    const itemAktif = daftarChecklist.querySelectorAll(
        '.item-checklist:not(.selesai)'
    );

    jumlahAktif.textContent = `${itemAktif.length} item aktif`;

    pesanKosong.hidden = semuaItem.length > 0;
}

// 3. Menambahkan item baru
function tambahItem(judul) {
    // Membuat elemen
    const item = document.createElement('li');
    item.classList.add('item-checklist');

    const teksJudul = document.createElement('span');
    teksJudul.classList.add('judul-item');
    teksJudul.textContent = judul;

    // Membuat tombol status
    const tombolStatus = document.createElement('button');
    tombolStatus.type = 'button';
    tombolStatus.classList.add('tombol-status');
    tombolStatus.textContent = 'Selesai';
    tombolStatus.setAttribute('aria-pressed', 'false');

    // Membuat tombol hapus
    const tombolHapus = document.createElement('button');
    tombolHapus.type = 'button';
    tombolHapus.classList.add('tombol-hapus');
    tombolHapus.textContent = 'Hapus';

    // Mengelompokkan tombol
    const aksiItem = document.createElement('div');
    aksiItem.classList.add('aksi-item');
    aksiItem.append(tombolStatus, tombolHapus);

    // Memasukkan elemen ke dalam item
    item.append(teksJudul, aksiItem);
    daftarChecklist.appendChild(item);

    // Event untuk mengubah status
    tombolStatus.addEventListener('click', function () {
        const sudahSelesai = item.classList.toggle('selesai');

        tombolStatus.textContent = sudahSelesai ? 'Aktifkan' : 'Selesai';
        tombolStatus.setAttribute('aria-pressed', String(sudahSelesai));

        perbaruiTampilan();
    });

    // Event untuk menghapus item
    tombolHapus.addEventListener('click', function () {
        item.remove();
        perbaruiTampilan();
    });

    perbaruiTampilan();
}

// 4. Event submit pada form
formChecklist.addEventListener('submit', function (event) {
    event.preventDefault();

    const judul = inputItem.value.trim();

    // Menolak judul kosong
    if (judul === '') {
        inputItem.focus();
        return;
    }

    tambahItem(judul);

    // Mengosongkan input setelah berhasil ditambahkan
    inputItem.value = '';
    inputItem.focus();
});

// 5. Tampilan awal
perbaruiTampilan();
