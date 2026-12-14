# LifeMetric

LifeMetric adalah web app personal berbahasa Indonesia untuk meninjau waktu, tugas, dan keuangan. Fase 0 menyiapkan fondasi React dan Laravel, antarmuka responsif, serta shell PWA. Dashboard dan halaman modul saat ini memakai data contoh. Pencatatan aktivitas, transaksi, tugas, dan autentikasi dikerjakan pada fase berikutnya.

## Jalankan antarmuka

Gunakan Node.js 24 dan jalankan perintah berikut dari workspace.

```sh
cd frontend
npm ci
npm run dev
```

Buka `http://localhost:5173`. Mode gelap tersimpan di browser. Untuk mencoba service worker pada build produksi, jalankan `npm run build` lalu `npm run preview` dan buka `http://localhost:4173`. Instalasi PWA tersedia pada browser yang mendukungnya melalui localhost atau HTTPS.

## Jalankan API dan MySQL

Gunakan PHP 8.5, Composer 2, dan Docker Compose. Aktifkan ekstensi PHP yang disyaratkan Laravel, termasuk `fileinfo`, `mbstring`, `pdo_mysql`, dan `pdo_sqlite` untuk pengujian lokal. Jalankan perintah berikut dari workspace.

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
docker compose up -d --wait mysql
Set-Location backend
composer install
php artisan key:generate
php artisan migrate
php artisan serve --host=127.0.0.1 --port=8000
```

Vite meneruskan `/api` dari alamat frontend ke Laravel. Halaman Pengaturan menampilkan status koneksi berdasarkan `GET /api/v1/health`. Untuk backend lokal di port lain, atur `LIFEMETRIC_API_ORIGIN` pada proses Vite. Nilai kredensial di contoh konfigurasi hanya untuk database pengembangan lokal.

## Pemeriksaan

| Area | Perintah |
| --- | --- |
| UI | Dari `frontend`, jalankan `npm run lint`, `npm test`, dan `npm run build` |
| Browser | Dari `frontend`, jalankan `npx playwright install chromium` lalu `npm run test:e2e` setelah build |
| API | Dari `backend`, jalankan `composer exec pint -- --test` dan `php artisan test` |
| MySQL | Jalankan `php artisan migrate` pada database lokal kosong atau disposable, lalu cek endpoint kesehatan |

[PRD](docs/PRD.md) · [API](docs/API.md) · [Keputusan](docs/DECISIONS.md) · [Deployment](docs/DEPLOYMENT.md)
