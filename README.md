# Cerdas Ceria — Belajar Berhitung & Membaca SD Kelas 1–3

Aplikasi web edukasi interaktif berbahasa Indonesia untuk membantu siswa kelas 1, 2, dan 3 SD belajar **Berhitung** dan **Membaca** dengan ilustrasi diorama 3D animasi, suara pelafalan bahasa Indonesia (`id-ID`) untuk semua perangkat, serta pencatatan progres perkembangan siswa.

## Persiapan Upload ke GitHub & GitHub Pages

Proyek ini sudah disiapkan agar langsung dapat di-build dan dipublikasikan otomatis ke **GitHub Pages** menggunakan workflow `.github/workflows/deploy.yml` (jalur relatif `base: './'` dan penanda `.nojekyll` sudah aktif).

### Langkah 1: Unggah Proyek ke GitHub

Jika menggunakan Git di komputer Anda:

```bash
git init
git add .
git commit -m "Upload aplikasi belajar Cerdas Ceria SD Kelas 1-3"
git branch -M main
git remote add origin https://github.com/USERNAME/cerdas-ceria.git
git push -u origin main
```

*(Jika mengunggah lewat web GitHub, pastikan folder tersembunyi `.github/workflows/deploy.yml` ikut terunggah ke repositori.)*

### Langkah 2: Aktifkan GitHub Pages

1. Buka repositori Anda di GitHub lalu masuk ke **Settings → Pages**.
2. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions** (jangan pilih *Deploy from a branch*, karena proyek React + Vite perlu di-build terlebih dahulu).
3. Buka tab **Actions** dan pastikan workflow **Deploy Cerdas Ceria to GitHub Pages** berjalan hingga berstatus selesai (centang hijau).
4. Klik tautan **Visit site** untuk membuka aplikasi di `https://USERNAME.github.io/cerdas-ceria/`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```
