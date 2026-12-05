# Cerdas Ceria — Belajar Berhitung & Membaca SD Kelas 1–3

Aplikasi web edukasi interaktif berbahasa Indonesia untuk membantu siswa kelas 1, 2, dan 3 SD belajar **Berhitung** dan **Membaca** dengan simulator visual, suara pelafalan bahasa Indonesia, serta pencatatan progres perkembangan siswa.

## Menampilkan di GitHub Pages (Penting agar tidak blank putih)

Aplikasi ini menggunakan React + Vite sehingga **harus di-build terlebih dahulu** sebelum tampil di GitHub Pages. Jika GitHub Pages masih diatur ke *Deploy from a branch (`main / root`)*, browser hanya akan membuka `index.html` mentah dan halaman tampak putih kosong.

Ikuti langkah berikut di repositori GitHub Anda:

1. Pastikan seluruh file proyek (termasuk folder `.github/workflows/deploy.yml`) sudah di-push ke branch `main` atau `master`.
2. Buka tab **Settings → Pages** di repositori GitHub Anda.
3. Pada bagian **Build and deployment → Source**, ubah dari *Deploy from a branch* menjadi **GitHub Actions**.
4. Buka tab **Actions** di repositori Anda, lalu jalankan atau tunggu workflow **Deploy Cerdas Ceria to GitHub Pages** selesai (`✓`).
5. Setelah hijau/selesai, klik tautan **Visit site** — aplikasi akan tampil penuh di `https://<username>.github.io/<nama-repo>/`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```
