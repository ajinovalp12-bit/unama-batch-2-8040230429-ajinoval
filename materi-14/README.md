# Materi 14 — React Pengelolaan Data dan State

## Proyek: Buku Kontak Interaktif

Aplikasi buku kontak interaktif dibuat menggunakan React dan Vite. Aplikasi memungkinkan pengguna melihat, menambahkan, mengubah, dan menghapus kontak secara lokal selama aplikasi berjalan.

## Teknologi dan Konsep
- `useState` untuk mengelola state formulir dan tema.
- `useEffect` untuk menjalankan proses pengambilan data.
- `useReducer` untuk mengelola state kontak.
- `useContext` untuk menyediakan tema melalui `ThemeProvider`.
- Custom hook `useContacts` untuk mengambil data kontak.
- Controlled form dan validasi input.

## Struktur Data Kontak

Data awal berada di `public/contacts.json`. Setiap kontak memiliki:
- `id`: identitas kontak.
- `name`: nama kontak.
- `email`: alamat email.
- `category`: kategori kontak.

## Cara Menjalankan

Dari folder utama repository, jalankan:

```bash
cd materi-14
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite di terminal.

## Cara Menggunakan Aplikasi

1. Tunggu sampai data kontak berhasil dimuat.
2. Isi nama, email, dan kategori untuk menambahkan kontak.
3. Tekan tombol Tambah Kontak.
4. Tekan Edit untuk mengubah data kontak.
5. Tekan Hapus untuk menghapus kontak.
6. Gunakan tombol tema untuk mengganti tema terang dan gelap.

## Mengosongkan Data Kontak

1. Buka `public/contacts.json`.
2. Ganti seluruh isinya menjadi:

```json
[]
```

3. Simpan file dan muat ulang halaman aplikasi.

Untuk mengembalikan data awal, isi kembali file tersebut dengan data kontak sebelumnya.

## Menyimulasikan Kegagalan Fetch

1. Pastikan server Vite sedang berjalan.
2. Buka terminal PowerShell baru pada folder utama repository.
3. Jalankan:

```powershell
Rename-Item .\materi-14\public\contacts.json contacts-backup.json
```

4. Muat ulang halaman aplikasi. Pesan error dan tombol Coba Lagi akan ditampilkan.
5. Pulihkan file JSON dengan perintah:

```powershell
Rename-Item .\materi-14\public\contacts-backup.json contacts.json
```

6. Tekan tombol Coba Lagi untuk memuat data kembali.

## Catatan

Penambahan, perubahan, dan penghapusan kontak hanya disimpan dalam state aplikasi selama aplikasi berjalan. Perubahan tidak disimpan secara permanen ke file JSON atau database.

## Bukti Tampilan

Screenshot aplikasi tersedia di [bukti/tampilan.png](bukti/tampilan.png).