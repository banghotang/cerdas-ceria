# Cerdas Ceria — Belajar Berhitung & Membaca SD Kelas 1–3

Aplikasi web edukasi interaktif berbahasa Indonesia untuk membantu siswa kelas 1, 2, dan 3 SD belajar **Berhitung** dan **Membaca** dengan simulator visual, suara pelafalan bahasa Indonesia, serta pencatatan progres perkembangan siswa.

## Fitur Utama

- **Berhitung Interaktif (Kelas 1–3 SD)**:
  - **Kelas 1**: Mengenal & Menghitung Benda (1–20), Penjumlahan & Pengurangan Visual + Garis Bilangan.
  - **Kelas 2**: Nilai Tempat (Ratusan, Puluhan, Satuan) & Perkalian Konsep Pengelompokan.
  - **Kelas 3**: Perkalian & Pembagian Adil (Dot Matrix & Kotak Bagi) serta Pecahan Sederhana Interaktif.
- **Membaca Interaktif (Kelas 1–3 SD)**:
  - **Kelas 1**: Papan Huruf A–Z bersuara & Merangkai Suku Kata (`ba-bi-bu-be-bo`).
  - **Kelas 2**: Membaca Kalimat Sorot Kata-demi-Kata & Susun Kalimat serta Ejaan `ng/ny`.
  - **Kelas 3**: Cerita Pendek Bergambar dengan Pemahaman Bacaan & Latihan Kosakata Sinonim.
- **Progres Perkembangan Siswa**:
  - Multi-profil siswa (tersimpan otomatis di browser menggunakan `localStorage`).
  - Pelacakan bintang, akurasi jawaban, tingkat penguasaan per topik, riwayat latihan, cetak rapor, serta ekspor/impor data JSON.

## Menampilkan di GitHub Pages

1. Unggah seluruh kode proyek ini ke repositori GitHub Anda (branch `main`).
2. Buka **Settings → Pages** di repositori GitHub Anda.
3. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
4. Setiap kali ada perubahan di branch `main`, workflow `.github/workflows/deploy.yml` akan otomatis membangun dan memublikasikan aplikasi ke GitHub Pages.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```
