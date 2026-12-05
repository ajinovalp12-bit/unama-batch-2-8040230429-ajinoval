# Tugas UNAMA Batch 2

**Nama:** Aji Noval Pratama

**NIM:** 8040230429

**Kelas:** Full Stack Developer

---

## Materi 01 â€” HTML Dasar

**Proyek:** Profil Mahasiswa

**File yang dibuat:**
- `materi-01/index.html`
- `materi-01/assets/foto.jpg`

**Cara menjalankan:**

Buka file `materi-01/index.html` melalui browser.

### Pengujian Materi 01 â€” HTML Dasar

| No. | Skenario pengujian | Hasil aktual |
|---|---|---|
| 1 | Membuka halaman profil | Halaman profil berhasil ditampilkan dengan judul utama dan bagian profil. |
| 2 | Mengeklik tautan Kontak | Browser berhasil menuju bagian kontak dengan URL berakhiran `#kontak`. |
| 3 | Mengeklik tautan portofolio | Tautan portofolio berhasil dibuka. |
| 4 | Mengubah sementara jalur foto | Teks alternatif gambar berhasil ditampilkan saat foto gagal dimuat. |

**Bukti pengujian:** [Lihat screenshot Materi 01](materi-01/bukti/tampilan.png)

---

## Materi 02 â€” HTML Semantik dan Form

**Cara menjalankan:**

Buka file `materi-02/index.html` melalui browser.

### Pengujian Materi 02 â€” HTML Semantik dan Form

| No. | Skenario pengujian | Hasil aktual |
|---|---|---|
| 1 | Mengisi email dengan format tidak valid (`andi@`) | Browser menolak pengiriman formulir. |
| 2 | Mengirim formulir tanpa mencentang persetujuan | Browser menolak pengiriman formulir. |
| 3 | Mengisi formulir dengan data valid | Berhasil diarahkan ke halaman `terima-kasih.html`. |
| 4 | Memutar audio dan video | Audio dan video berhasil diputar. |
| 5 | Memeriksa tabel jadwal | Tiga sesi tampil dengan kolom Waktu, Materi, dan Pemateri. |

**Bukti screenshot:**
- [Tampilan halaman 1](materi-02/bukti/tampilan-index-1.png)
- [Tampilan halaman 2](materi-02/bukti/tampilan-index-2.png)
- [Halaman terima kasih](materi-02/bukti/tampilan-terima-kasih.png)

---

## Materi 03 â€” CSS Dasar

**Proyek:** Kartu Profil Mentor

**File yang dibuat:**
- `materi-03/index.html`
- `materi-03/style.css`
- `materi-03/assets/`

**Cara menjalankan:**

Buka file `materi-03/index.html` melalui browser.

### Pengujian Materi 03 â€” CSS Dasar

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Isi bio lima paragraf | Area bio dapat digulir. | Area bio berhasil digulir di dalam kotaknya. |
| 2 | Ubah padding dan border | Kartu tetap di dalam kontainer. | Kartu tetap berada di dalam kontainer setelah padding dan border diperbesar. |
| 3 | Perkecil browser ke 375 px | Label tetap melekat pada pojok kartu dan tautan terbaca. | Label tetap berada di pojok kartu dan kedua tautan tetap terbaca pada lebar 375 px. |

**Bukti pengujian:** [Lihat screenshot pengujian Materi 03](materi-03/bukti/tampilan.png)

---

## Materi 04 â€” CSS Layout dan Responsif

**Proyek:** Galeri Proyek Mahasiswa

**File yang dibuat:**
- `materi-04/index.html`
- `materi-04/style.css`
- `materi-04/assets/`

**Cara menjalankan:**

Buka file `materi-04/index.html` melalui browser.

### Pengujian Materi 04 â€” CSS Layout dan Responsif

| No. | Skenario pengujian | Hasil aktual |
|---|---|---|
| 1 | Menguji tampilan pada lebar 375 px | Enam kartu berhasil ditampilkan dalam satu kolom. |
| 2 | Menguji tampilan pada lebar 768 px | Enam kartu berhasil ditampilkan dalam dua kolom. |
| 3 | Menguji tampilan pada lebar 1280 px | Enam kartu berhasil ditampilkan dalam tiga kolom. |
| 4 | Menekan tombol Tab | Fokus keyboard pada tautan terlihat dengan jelas. |
| 5 | Mengarahkan pointer ke kartu | Efek hover dan transisi berjalan, gambar tetap proporsional, serta tidak terjadi scroll horizontal. |

**Bukti pengujian:** [Lihat screenshot Materi 04](materi-04/bukti/tampilan.png)

## Materi 05 â€” Tailwind CSS Dasar

**Proyek:** Katalog Kelas

Membuat halaman katalog kelas menggunakan Tailwind CSS v4 dengan proses build. Halaman menampilkan hero section, enam kartu kelas, informasi durasi, dan tautan menuju informasi pendaftaran.

### Fitur
- Hero section dengan judul dan deskripsi.
- Enam kartu kelas: HTML Dasar, CSS Dasar, Tailwind CSS, JavaScript, DOM JavaScript, dan React.
- Informasi tingkat kelas dan durasi pembelajaran.
- Tautan menuju katalog dan informasi pendaftaran.
- Tampilan responsif menggunakan utility class Tailwind CSS.

### Struktur File
- `materi-05/package.json`
- `materi-05/package-lock.json`
- `materi-05/src/index.html`
- `materi-05/src/input.css`
- `materi-05/src/output.css`
- `materi-05/bukti/tampilan.png`

### Cara Menjalankan
```bash
cd materi-05
npm ci
npm start
```

Buka file `src/index.html` melalui browser setelah proses build Tailwind berjalan.

### Pengujian Materi 05 â€” Tailwind CSS Dasar

| No. | Skenario pengujian | Hasil aktual |
|---|---|---|
| 1 | Menguji tampilan pada lebar 375 px | Enam kartu tampil dalam satu kolom. |
| 2 | Menguji tampilan pada lebar 768 px | Enam kartu tampil dalam dua kolom. |
| 3 | Menguji tampilan pada lebar 1280 px | Enam kartu tampil dalam tiga kolom. |
| 4 | Mengubah utility warna dan menjalankan build | Warna hero berhasil berubah setelah proses build. |
| 5 | Mengeklik tautan pendaftaran | Halaman berhasil menuju bagian Informasi Pendaftaran. |

**Bukti tampilan:** [Lihat screenshot Materi 05](materi-05/bukti/tampilan.png)

---

## Materi 06 â€” Tailwind CSS Lanjutan

**Proyek:** Form Pendaftaran Bertema Terang dan Gelap

Membuat form pendaftaran kelas menggunakan Tailwind CSS v4 dengan plugin Forms, token warna khusus, serta dukungan tema terang dan gelap berbasis class.

### Fitur
- Form nama lengkap, email, pilihan kelas, dan checkbox persetujuan.
- Plugin `@tailwindcss/forms`.
- Token warna khusus menggunakan `@theme`.
- Variasi `hover:`, `focus-visible:`, `invalid:`, dan `disabled:`.
- Pesan bantuan pada input email.
- Mode gelap menggunakan `@custom-variant dark` dan utility `dark:`.
- Tombol pengalih tema.

### Struktur File
- `materi-06/package.json`
- `materi-06/package-lock.json`
- `materi-06/src/index.html`
- `materi-06/src/input.css`
- `materi-06/src/output.css`
- `materi-06/bukti/tampilan.png`

### Cara Menjalankan
```bash
cd materi-06
npm ci
npm start
```

Buka file `src/index.html` melalui browser setelah proses build Tailwind berjalan.

### Pengujian Materi 06 â€” Tailwind CSS Lanjutan

| No. | Skenario pengujian | Hasil aktual |
|---|---|---|
| 1 | Menguji tema terang | Form tampil dengan latar dan teks yang terbaca. |
| 2 | Menguji tema gelap | Latar, teks, dan bidang form berubah menjadi tema gelap. |
| 3 | Menekan tombol Tab | Ring fokus terlihat pada elemen interaktif. |
| 4 | Memasukkan email `andi@` | Input email menampilkan gaya invalid. |
| 5 | Memilih kelas dengan kuota penuh | Pilihan tidak dapat diaktifkan. |

**Bukti tampilan:** [Lihat screenshot Materi 06](materi-06/bukti/tampilan.png)

## Materi 07 â€” JavaScript Dasar

**Proyek:** Program Kasir Kantin

### Deskripsi
Membuat program kasir kantin sederhana menggunakan JavaScript dan Node.js untuk mengelola daftar produk, keranjang belanja, menghitung subtotal, memberikan diskon anggota, serta mencetak struk transaksi.

### Fitur
- Menampilkan katalog lima produk menggunakan array of objects.
- Menampilkan produk tersedia menggunakan `filter()`.
- Menambahkan produk ke keranjang menggunakan `push()`.
- Menghapus produk dari keranjang menggunakan `splice()`.
- Menghitung subtotal setiap produk menggunakan `map()`.
- Menghitung total belanja menggunakan `reduce()`.
- Memberikan diskon 10% untuk anggota dengan subtotal minimal Rp50.000.
- Memvalidasi jumlah pembelian agar hanya menerima bilangan bulat positif.
- Mencetak struk menggunakan perulangan.

### Struktur Folder
```text
materi-07/
â”œâ”€â”€ src/
â”‚   â””â”€â”€ kasir.js
â””â”€â”€ bukti/
    â””â”€â”€ output.txt
```

### Cara Menjalankan
```bash
node src/kasir.js
```

### Hasil Pengujian

| Pengujian | Hasil |
|---|---|
| Anggota, roti 2 dan susu 1 | Total Rp49.500 |
| Nonanggota, roti 2 dan susu 1 | Total Rp55.000 |
| Menghapus susu dari keranjang | Total Rp40.000 |
| Input kosong | Ditolak |
| Input bukan angka (`abc`) | Ditolak |
| Input nol, negatif, dan desimal | Ditolak |

### Bukti Pengujian
[Lihat output pengujian Materi 07](materi-07/bukti/output.txt)

## Materi 08 â€” Function, Scope, Hoisting, Closure, dan This

**Proyek:** Penghitung Tiket Workshop

### Deskripsi
Membuat program konsol menggunakan JavaScript untuk mengelola kuota tiket dua sesi workshop secara independen. Program menerapkan function declaration, function expression, arrow function, scope, closure, hoisting, dan penggunaan `this` pada object.

### Fitur
- Membuat sesi workshop menggunakan function declaration.
- Menyimpan kuota dalam scope lokal fungsi.
- Mengakses kuota melalui closure.
- Memesan tiket dan memeriksa sisa kuota.
- Memvalidasi jumlah tiket menggunakan function expression.
- Memformat ringkasan menggunakan arrow function.
- Menggunakan method object dan `this` untuk membaca nama sesi.
- Mendemonstrasikan hoisting pada function declaration dan function expression.
- Menangani ReferenceError pada function expression yang dipanggil sebelum deklarasi.

### Struktur Folder
```text
materi-08/
â”œâ”€â”€ src/
â”‚   â””â”€â”€ tiket.js
â””â”€â”€ bukti/
    â””â”€â”€ output.txt
```

### Cara Menjalankan
```bash
node src/tiket.js
```

### Hasil Pengujian

| Pengujian | Hasil Aktual |
|---|---|
| Sesi A kuota 5, memesan 2 tiket | Sisa kuota 3 |
| Sesi B kuota 3 | Tetap 3 |
| Sesi A memesan 4 tiket lagi | Ditolak, sisa tetap 3 |
| Memesan 0 dan 1.5 tiket | Ditolak |
| Function declaration dipanggil sebelum deklarasi | Berhasil |
| Function expression dipanggil sebelum deklarasi | ReferenceError berhasil ditangani |

### Bukti Pengujian
[Lihat output pengujian Materi 08](materi-08/bukti/output.txt)

## Materi 09 â€” Prototype dan OOP

**Proyek:** Sistem Peminjaman Buku

### Deskripsi
Membuat program konsol menggunakan JavaScript untuk mengelola peminjaman dan pengembalian buku. Program menerapkan konsep Object-Oriented Programming (OOP), inheritance, encapsulation, polymorphism, static method, dan prototype.

### Fitur
- Membuat class dasar `Buku` dengan constructor.
- Membuat class turunan `BukuFisik` dan `BukuDigital`.
- Menggunakan private field `#sedangDipinjam` untuk menyimpan status peminjaman.
- Menggunakan private method `#validasiStatus()` untuk memvalidasi perubahan status.
- Menyediakan method publik untuk meminjam dan mengembalikan buku.
- Menerapkan inheritance menggunakan `extends` dan `super()`.
- Menggunakan method overriding untuk menentukan durasi peminjaman: 7 hari untuk buku fisik dan 3 hari untuk buku digital.
- Menggunakan static method `validasiKode()` untuk memvalidasi kode buku berformat `BK-001`.
- Menerapkan polymorphism melalui pemanggilan method yang sama dari satu array.
- Membandingkan referensi method prototype dari dua instance kelas yang sama.

### Struktur Folder
```text
materi-09/
â”œâ”€â”€ src/
â”‚   â””â”€â”€ perpustakaan.js
â””â”€â”€ bukti/
    â””â”€â”€ output.txt
```

### Cara Menjalankan
```bash
node src/perpustakaan.js
```

### Hasil Pengujian

| Pengujian | Hasil Aktual |
|---|---|
| Validasi kode `BK-001` dan `ABC` | Valid dan tidak valid |
| Mengembalikan buku yang belum dipinjam | Ditolak |
| Meminjam buku dua kali | Pertama berhasil, kedua ditolak |
| Mengembalikan lalu meminjam kembali | Berhasil |
| Perbandingan referensi method prototype | `true` |
| Durasi buku fisik dan digital | 7 hari dan 3 hari |

### Bukti Pengujian
[Lihat output pengujian Materi 09](materi-09/bukti/output.txt)

## Materi 10 â€” JavaScript Asynchronous

**Proyek:** Pencarian Pengguna

Program pencarian data pengguna berdasarkan ID menggunakan konsep asynchronous JavaScript dan Node.js. Program menampilkan data nama dan email pengguna serta menangani berbagai kondisi ketika proses pencarian dilakukan.

### Fitur yang Dibuat
- Demonstrasi callback menggunakan `setTimeout()` untuk memahami urutan eksekusi program.
- Demonstrasi Promise menggunakan `resolve`, `reject`, `.then()`, `.catch()`, dan `.finally()`.
- Pengambilan ID pengguna melalui command line arguments.
- Validasi ID agar hanya menerima bilangan bulat positif.
- Pencarian pengguna menggunakan `async/await` dan simulasi Fetch API melalui `mockFetch`.
- Penanganan respons berhasil, pengguna tidak ditemukan (404), input tidak valid, dan gangguan jaringan.
- Penggunaan `try`, `catch`, dan `finally` untuk menangani proses asynchronous.

### Struktur Folder
```text
materi-10/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ pengguna.js
â”‚   â””â”€â”€ mock-fetch.js
â””â”€â”€ bukti/
    â””â”€â”€ output.txt
```

### Cara Menjalankan
Jalankan perintah berikut dari folder `materi-10`:

```bash
node src/pengguna.js 1
node src/pengguna.js 9999
node src/pengguna.js abc
node src/pengguna.js 1 reject
```

**Simulasi Fetch Berhasil dan Gagal:**
- Fetch berhasil: jalankan `node src/pengguna.js 1` untuk menampilkan data pengguna.
- Fetch gagal: jalankan `node src/pengguna.js 1 reject` untuk menyimulasikan gangguan jaringan.
- Pengguna tidak ditemukan: jalankan `node src/pengguna.js 9999` untuk menguji respons 404.

### Hasil Pengujian

| Skenario | Hasil |
|---|---|
| ID `1` | Data pengguna berhasil ditampilkan. |
| ID `9999` | Pengguna tidak ditemukan (404). |
| ID `abc` | Input ditolak karena bukan integer positif. |
| ID `1 reject` | Gangguan jaringan berhasil ditangani oleh `catch`. |
| Proses selesai | Pesan selesai ditampilkan melalui `finally`. |

**Bukti Pengujian:** [Lihat output pengujian Materi 10](materi-10/bukti/output.txt)

## Materi 11 â€” DOM dan Event

**Proyek:** Checklist Persiapan Workshop

Membuat halaman checklist interaktif untuk mencatat, menandai, dan menghapus daftar persiapan workshop menggunakan HTML, CSS, dan JavaScript DOM.

### Fitur yang Dibuat
- Memilih elemen HTML menggunakan `querySelector()`.
- Menangani event form menggunakan `addEventListener()`.
- Mencegah halaman reload menggunakan `preventDefault()`.
- Membersihkan input menggunakan `trim()` dan menolak judul kosong.
- Membuat elemen baru secara dinamis menggunakan `createElement()`.
- Mengisi judul item menggunakan `textContent`.
- Mengubah status item selesai dan aktif menggunakan `classList.toggle()`.
- Menggunakan atribut `aria-pressed` pada tombol status.
- Menghapus item menggunakan `remove()`.
- Memperbarui jumlah item aktif dan pesan daftar kosong setelah setiap perubahan.

### Struktur Folder
```text
materi-11/
â”œâ”€â”€ index.html
â”œâ”€â”€ script.js
â”œâ”€â”€ style.css
â””â”€â”€ bukti/
    â””â”€â”€ tampilan.png
```

### Cara Menjalankan
Buka file `index.html` menggunakan browser.

### Hasil Pengujian

| No. | Skenario Pengujian | Hasil Aktual |
|---|---|---|
| 1 | Membuka halaman | Jumlah 0 item aktif dan pesan daftar kosong muncul. |
| 2 | Mengirim input berisi spasi saja | Item tidak ditambahkan dan jumlah tetap 0. |
| 3 | Menambahkan Siapkan laptop dan Cek proyektor | Kedua item muncul dan jumlah menjadi 2 item aktif. |
| 4 | Menandai item selesai | Jumlah berubah menjadi 1 dan `aria-pressed` menjadi `true`. |
| 5 | Mengaktifkan kembali item | Jumlah kembali menjadi 2 dan `aria-pressed` menjadi `false`. |
| 6 | Menghapus kedua item | Jumlah kembali menjadi 0 dan pesan daftar kosong muncul. |

**Bukti Tampilan:** [Lihat screenshot Materi 11](materi-11/bukti/tampilan.png)

## Materi 12 â€” React Dasar dan Lifecycle

**Proyek:** Panel Sesi Belajar

Membuat aplikasi panel sesi belajar menggunakan React dan Vite. Aplikasi menampilkan profil mentor serta timer untuk mengatur durasi sesi belajar.

### Fitur yang Dibuat
- Menggunakan Class Component untuk menampilkan salam.
- Membuat Function Component `MentorCard`, `CustomButton`, dan `SessionTimer`.
- Mengirim data mentor melalui props.
- Menggunakan `className` dan `style` untuk variasi tampilan kartu mentor.
- Meneruskan atribut tombol seperti `disabled` menggunakan rest props.
- Mengelola waktu dan status timer menggunakan `useState`.
- Menggunakan `useEffect` dan `setInterval()` untuk menjalankan timer setiap detik.
- Membersihkan interval menggunakan `clearInterval()` ketika timer dijeda atau komponen dilepas.
- Menyediakan tombol Mulai, Jeda, Reset, serta Sembunyikan dan Tampilkan Timer.

### Struktur Folder
```text
materi-12/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”œâ”€â”€ Greeting.jsx
â”‚   â”‚   â”œâ”€â”€ MentorCard.jsx
â”‚   â”‚   â”œâ”€â”€ CustomButton.jsx
â”‚   â”‚   â””â”€â”€ SessionTimer.jsx
â”‚   â”œâ”€â”€ App.jsx
â”‚   â”œâ”€â”€ App.css
â”‚   â”œâ”€â”€ index.css
â”‚   â””â”€â”€ main.jsx
â”œâ”€â”€ bukti/
â”‚   â””â”€â”€ tampilan.png
â”œâ”€â”€ package.json
â””â”€â”€ package-lock.json
```

### Cara Menjalankan
```bash
cd materi-12
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite di terminal.

### Hasil Pengujian

| No. | Skenario Pengujian | Hasil Aktual |
|---|---|---|
| 1 | Membuka halaman | Dua kartu mentor tampil dan timer menunjukkan 00:00. |
| 2 | Menjalankan timer | Angka timer bertambah setiap detik. |
| 3 | Menekan tombol Jeda | Timer berhenti dan angka tidak bertambah. |
| 4 | Menekan tombol Reset | Timer kembali ke 00:00 dengan status Berhenti. |
| 5 | Menyembunyikan timer saat berjalan, lalu menampilkannya kembali | Timer kembali ke 00:00 dengan status Berhenti. |

**Bukti Tampilan:** [Lihat screenshot Materi 12](materi-12/bukti/tampilan.png)

## Materi 13 â€” React Hooks dan Rendering

**Proyek:** Panel Pengelola Tugas Belajar

Membuat aplikasi pengelola tugas belajar menggunakan React dan Vite. Aplikasi memungkinkan pengguna menambahkan tugas, mencari tugas berdasarkan judul, serta mengubah status tugas menjadi selesai atau aktif kembali.

### Fitur yang Dibuat
- Menggunakan `useState` untuk mengelola daftar tugas, judul tugas, dan kata kunci pencarian.
- Menggunakan `useRef` untuk mengembalikan fokus ke input setelah tugas ditambahkan.
- Menggunakan `useMemo` untuk menghitung hasil pencarian tugas.
- Menggunakan `useCallback` untuk mengelola perubahan status tugas.
- Menggunakan `memo` pada komponen `TaskRow`.
- Menerapkan conditional rendering untuk menampilkan daftar kosong, hasil pencarian kosong, atau daftar tugas.
- Menggunakan functional updater agar penambahan tiga contoh tugas tetap menghasilkan ID berbeda dan mempertahankan tugas sebelumnya.
- Menampilkan jumlah seluruh tugas dan jumlah tugas yang selesai.

### Struktur Folder
```text
materi-13/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â””â”€â”€ TaskRow.jsx
â”‚   â”œâ”€â”€ App.jsx
â”‚   â”œâ”€â”€ App.css
â”‚   â”œâ”€â”€ index.css
â”‚   â””â”€â”€ main.jsx
â”œâ”€â”€ bukti/
â”‚   â””â”€â”€ tampilan.png
â”œâ”€â”€ index.html
â”œâ”€â”€ package.json
â””â”€â”€ package-lock.json
```

### Cara Menjalankan
```bash
cd materi-13
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite di terminal.

### Hasil Pengujian

| No. | Skenario Pengujian | Hasil Aktual |
|---|---|---|
| 1 | Membuka halaman tanpa tugas | Pesan "Belum ada tugas" ditampilkan. |
| 2 | Menambahkan satu tugas | Tugas muncul dan fokus kembali ke input judul. |
| 3 | Menekan tombol Tambah 3 contoh | Tiga tugas berhasil ditambahkan dan tugas sebelumnya tetap ada. |
| 4 | Mencari tugas menggunakan DOM dan dom | Tugas "Latihan DOM" ditemukan pada kedua pencarian. |
| 5 | Mencari tugas yang tidak tersedia | Pesan "Tidak ada tugas yang cocok" ditampilkan. |
| 6 | Mengubah status salah satu tugas | Hanya tugas yang dipilih berubah menjadi selesai. |

**Bukti Tampilan:** [Lihat screenshot Materi 13](materi-13/bukti/tampilan.png)

## Materi 14 — React Pengelolaan Data dan State

**Proyek:** Buku Kontak Interaktif

Membuat aplikasi buku kontak menggunakan React dan Vite. Aplikasi memungkinkan pengguna melihat, menambahkan, mengubah, dan menghapus kontak. Data awal diambil dari file JSON lokal dan perubahan hanya tersimpan selama aplikasi berjalan.

### Fitur yang Dibuat
- Menggunakan custom hook `useContacts` untuk mengambil data kontak dengan `useEffect` dan `fetch`.
- Menggunakan `useReducer` untuk mengelola pemuatan data serta penambahan, pengubahan, dan penghapusan kontak.
- Menggunakan `useContext` melalui `ThemeProvider` untuk menyediakan tema terang dan gelap.
- Menggunakan controlled form untuk mengelola input nama, email, dan kategori kontak.
- Melakukan validasi nama wajib diisi dan format email harus valid.
- Menggunakan `.map()` untuk menampilkan daftar kontak dengan `key` berdasarkan ID.
- Menampilkan kondisi loading, error, daftar kosong, dan daftar kontak.
- Menyediakan tombol coba lagi ketika pengambilan data gagal.
- Menggunakan file `public/contacts.json` sebagai data awal.

### Struktur Folder
```text
materi-14/
  public/
    contacts.json
  src/
    components/
      ContactForm.jsx
      ContactList.jsx
      Header.jsx
    context/
      ThemeContext.jsx
    hooks/
      useContacts.js
    reducers/
      contactReducer.js
    App.jsx
    App.css
    index.css
    main.jsx
  bukti/
    tampilan.png
  index.html
  package.json
  package-lock.json
```

### Cara Menjalankan
```bash
cd materi-14
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite di terminal.

**Simulasi Fetch Berhasil dan Gagal:**

- **Fetch berhasil:** Pastikan file `public/contacts.json` tersedia, lalu jalankan aplikasi dengan `npm run dev`. Data kontak akan dimuat dari file JSON lokal.
- **Fetch gagal:** Ubah nama file `public/contacts.json` menjadi `contacts-backup.json`, kemudian muat ulang halaman. Aplikasi akan menampilkan pesan error dan tombol Coba Lagi.
- **Memulihkan fetch:** Kembalikan nama file menjadi `contacts.json`, lalu tekan tombol Coba Lagi. Data kontak seharusnya berhasil dimuat kembali.

### Hasil Pengujian

| No. | Skenario Pengujian | Hasil Aktual |
|---|---|---|
| 1 | Memuat halaman aplikasi | Tiga kontak awal berhasil ditampilkan. |
| 2 | Mengubah tema | Tema terang dan gelap berhasil berganti. |
| 3 | Mengirim formulir dengan nama kosong | Validasi nama wajib diisi ditampilkan. |
| 4 | Mengirim formulir dengan email tidak valid | Validasi email ditampilkan. |
| 5 | Menambahkan kontak baru | Kontak baru berhasil muncul pada daftar. |
| 6 | Mengubah data kontak | Data kontak berhasil diperbarui tanpa mengubah ID. |
| 7 | Menghapus kontak | Kontak yang dipilih berhasil dihapus. |
| 8 | Menghapus seluruh kontak | Pesan bahwa daftar kontak masih kosong ditampilkan. |
| 9 | Mensimulasikan kegagalan pengambilan data | Pesan error dan tombol Coba Lagi ditampilkan. |
| 10 | Menekan tombol Coba Lagi setelah file JSON dipulihkan | Data kontak berhasil dimuat kembali. |

**Bukti Tampilan:** [Lihat screenshot Materi 14](materi-14/bukti/tampilan.png)
