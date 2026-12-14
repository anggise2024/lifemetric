# LifeMetric API · Fase 0

Frontend menggunakan path `/api` pada origin yang sama. Pada pengembangan, proxy Vite meneruskan path ini ke Laravel.

| Endpoint | Respons | Kegunaan |
| --- | --- | --- |
| `GET /api/v1/health` | `200 {"status":"ok"}` | PHP dan koneksi database dapat melayani permintaan. |
| `GET /api/v1/health` | `503 {"status":"unavailable"}` | Koneksi atau query database gagal. |
| `GET /up` pada Laravel | `200` ketika Laravel dapat boot | Pemeriksaan liveness Laravel. |

Endpoint `/api/v1/health` bersifat publik dan memakai `Cache-Control: no-store`. Responsnya hanya memuat status. Service worker meneruskan permintaan API ke jaringan.
