# Keputusan Fase 0

- Workspace lokal menjadi sumber proyek selama pengembangan. Konfigurasi deployment Fase 0 menggunakan satu VM untuk Caddy, Laravel, dan MySQL. Caddy mengelola HTTPS dan MySQL berada di jaringan internal Docker. Peluncuran MVP tetap mengikuti fase hardening.
- Stack awal memakai React, TypeScript, Vite, React Router, Laravel 13, dan MySQL 8.4 LTS. Lockfile dan CI memakai Node.js 24 dan PHP 8.5. Laravel 13 memerlukan minimal PHP 8.3, sedangkan lockfile ini memakai dependensi yang membutuhkan PHP 8.5. [Vite](https://vite.dev/guide/) · [Laravel](https://laravel.com/docs/13.x/deployment) · [MySQL](https://dev.mysql.com/doc/refman/8.4/en/)
- CSS dengan token warna dan tipografi lokal digunakan untuk shell. Grafik ringkas Fase 0 dibuat dengan CSS dan menyediakan daftar data untuk pembaca layar. Integrasi library kalender atau grafik yang lebih kompleks dapat dipilih pada fase modul terkait.
- Halaman modul tersedia sebagai pratinjau berlabel data contoh. Tambah cepat mengarahkan ke modul dan filter, sementara pencatatan ke penyimpanan pengguna mengikuti urutan fase PRD. Tema tersimpan pada perangkat.
- Service worker diaktifkan pada build produksi. Cache berisi app shell dan aset statis. Permintaan API serta data privat memakai jaringan.
