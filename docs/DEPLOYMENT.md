# Deployment LifeMetric

## Demo di GitHub Pages

GitHub Pages menayangkan frontend React dengan data contoh. Paket ini memakai navigasi dengan `#` supaya tautan dan pemuatan ulang tetap berfungsi pada hosting statis. Laravel dan MySQL berjalan di server terpisah untuk deployment lengkap. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Vite](https://vite.dev/guide/static-deploy.html)

1. Buat repositori publik kosong, misalnya `lifemetric`, untuk memakai GitHub Pages dengan GitHub Free. Repositori publik dapat dilihat siapa saja. [GitHub Pages dan paket yang mendukungnya](https://docs.github.com/en/pages/getting-started-with-github-pages)
2. Push workspace ini ke branch `main`. File `.env`, `.env.production`, dependensi lokal, dan data pengembangan tetap di luar repositori. Periksa daftar file sebelum commit.
3. Pada repositori GitHub, buka **Settings → Pages**. Di bagian **Build and deployment**, set **Source** ke **GitHub Actions**.
4. Buka **Actions → Deploy demo to GitHub Pages → Run workflow** untuk publikasi pertama. Workflow mengunggah build `frontend/dist` dan menunjukkan URL pada hasil deployment. Push berikutnya pada `main` yang mengubah frontend akan memicu publikasi ulang. [Pengaturan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Untuk push pertama dari workspace yang belum memakai Git, jalankan perintah ini setelah mengganti `USERNAME` dengan akun GitHub tujuan.

```sh
git init -b main
git add .
git status --short
git commit -m "Initial LifeMetric project"
git remote add origin https://github.com/USERNAME/lifemetric.git
git push -u origin main
```

Untuk repositori `lifemetric`, alamat bawaan biasanya `https://USERNAME.github.io/lifemetric/`.

## Deployment lengkap di VM

Stack produksi menjalankan Caddy, Laravel, dan MySQL di satu VM Linux dengan Docker dan Compose. Caddy menyajikan build React dan meneruskan `/api` ke Laravel melalui HTTPS di alamat yang sama. MySQL memakai volume persisten dan jaringan internal Docker.

### Server dan DNS

Gunakan VM yang menyediakan Docker dan Compose, misalnya OCI Ampere A1 Always Free jika tersedia di region akun. Arahkan subdomain ke IP publik VM. Izinkan koneksi TCP 80 dan 443 pada firewall VM serta aturan jaringan penyedia. Caddy mengambil dan memperbarui sertifikat HTTPS secara otomatis. [Oracle Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [HTTPS Caddy](https://caddyserver.com/docs/automatic-https)

### Konfigurasi pada VM

Buat `.env.production` pada VM dari contoh berikut. Ganti `SITE_HOST` dengan subdomain tanpa `https://`. Simpan file itu di luar version control dan gunakan kredensial yang sama saat redeploy dengan volume MySQL yang sudah diinisialisasi.

```sh
umask 077
cp -n .env.production.example .env.production
```

Pada instalasi pertama, isi `APP_KEY` dengan `base64:` diikuti keluaran `openssl rand -base64 32`. Isi `MYSQL_PASSWORD` dan `MYSQL_ROOT_PASSWORD` dengan dua nilai berbeda, masing-masing dari `openssl rand -hex 32`. Pertahankan `APP_KEY` yang sama saat memperbarui aplikasi.

### Build, migrasi, dan mulai

```sh
docker compose --env-file .env.production -f compose.production.yaml build
docker compose --env-file .env.production -f compose.production.yaml up -d --wait mysql
docker compose --env-file .env.production -f compose.production.yaml run --rm backend php artisan migrate --force
docker compose --env-file .env.production -f compose.production.yaml up -d --wait
```

Buka alamat aplikasi via HTTPS dan cek `/api/v1/health` di domain yang sama. Respons yang diharapkan adalah `200` dengan `{"status":"ok"}`. Uji halaman `/planner` langsung untuk memastikan fallback navigasi berfungsi. Dashboard pada Fase 0 memakai data contoh.
