# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# LifeMetric — Personal Life Management

| Atribut | Keterangan |
|---|---|
| Versi | 1.0 |
| Tanggal | 14 Desember 2026 |
| Status | Draft untuk pengembangan |
| Platform | Responsive Web App / PWA |
| Pendekatan | AI-assisted software development |
| Tagline | Measure what matters |

## 1. Product overview
LifeMetric adalah aplikasi pengelolaan kehidupan pribadi yang mengintegrasikan perencanaan aktivitas, pencatatan waktu aktual, pengelolaan keuangan, target, kebiasaan, dan evaluasi berkala. Siklus utama: Plan → Do → Check → Act. Aplikasi membantu pengguna memahami penggunaan waktu dan uang serta menyesuaikannya dengan tujuan pribadi, tanpa menganggap istirahat sebagai kegagalan produktivitas.

### 1.1 Masalah
- Jadwal dan realisasi waktu sering tidak terdokumentasi secara terintegrasi.
- Pengeluaran kecil sulit dipantau dan dievaluasi secara rutin.
- Pengguna sulit mengetahui perkembangan mingguan dan bulanan terhadap target.
- Pencatatan yang rumit membuat pengguna tidak konsisten.

### 1.2 Tujuan
- Memudahkan planning dan pencatatan aktivitas aktual, baik dengan timer maupun input manual.
- Mencatat pemasukan, pengeluaran, saldo wallet, dan penggunaan anggaran.
- Menyediakan evaluasi harian, mingguan, bulanan dan rentang tanggal khusus.
- Mendukung target dan kebiasaan yang dapat disesuaikan.
- Menyediakan insight deskriptif yang transparan dan dapat ditindaklanjuti.

### 1.3 Target pengguna dan asumsi
Pengguna individu: pekerja, mahasiswa, freelancer, atau siapa pun yang ingin mengelola kehidupan pribadi. Sistem mendukung banyak akun independen sejak awal; tidak ada fitur kolaborasi atau akses silang antar pengguna. Default bahasa Indonesia, IDR, zona waktu Asia/Jakarta, awal minggu Senin; timezone dapat dikonfigurasi. Nama produk, stack dan prioritas di dokumen ini adalah usulan, bukan keputusan final pengguna.

## 2. Scope dan prioritas
| Modul | Prioritas | Rilis |
|---|---|---|
| Authentication & settings | P0 | MVP |
| Dashboard | P0 | MVP |
| Daily planner & tasks | P0 | MVP |
| Time tracker & activity log | P0 | MVP |
| Transactions & wallets | P0 | MVP |
| Budget | P0 | MVP |
| Daily/weekly/monthly reports | P0 | MVP |
| Goal & habit tracker | P1 | Rilis 2 |
| Rule-based insight, export, reminders | P1 | Rilis 2 |
| Kalender eksternal, AI insight, native mobile | P2 | Rilis 3 |

Di luar MVP: integrasi rekening bank, pembayaran aktual, investasi, sinkronisasi kalender, AI generatif, pelacakan perangkat otomatis, kolaborasi, transaksi multi-mata uang, dan sinkronisasi offline untuk operasi tulis. PWA MVP dapat diinstal dan menyediakan app shell offline; pencatatan memerlukan koneksi serta pesan kesalahan yang jelas jika offline.

## 3. User roles dan security boundary
- Guest: registrasi, login, reset password.
- User: CRUD data miliknya, konfigurasi, laporan, ekspor dan penghapusan akun.
- Tidak ada admin bisnis pada MVP. Pemeliharaan dilakukan oleh operator infrastruktur tanpa dashboard untuk membaca data privat pengguna.
- Semua query, agregasi, ekspor, dan relasi harus dibatasi user_id oleh backend; ID yang diterima dari client wajib divalidasi kepemilikannya. UI bukan security boundary.

## 4. Information architecture
Navigasi utama mobile: Home | Planner | Tracker | Finance | Reports. Menu tambahan melalui profil: Goals & Habits (rilis 2), Settings. Tombol quick add membuka pilihan task, activity, expense, income. Desktop memakai sidebar dengan struktur yang sama. Finance memiliki tab Transactions, Wallets, Budget. Reports memiliki filter Daily, Weekly, Monthly, Custom.

## 5. Functional requirements

### 5.1 Authentication & Settings (AUTH)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| AUTH-01 | Registrasi email unik dan password, login/logout | Email duplikat ditolak; password di-hash; logout mengakhiri sesi |
| AUTH-02 | Reset password dan verifikasi email | Token sekali pakai dan kedaluwarsa; respons reset tidak membocorkan keberadaan akun |
| AUTH-03 | Profil dan preferensi | Nama, timezone, awal minggu, target produktif harian dan bahasa tersimpan; default berlaku untuk akun baru |
| AUTH-04 | Kategori personal | Buat, ubah, arsip kategori; riwayat tetap dapat ditampilkan; kategori arsip tidak dapat dipilih untuk entri baru |
| AUTH-05 | Privasi akun | Pengguna dapat mengekspor data pribadinya dan meminta penghapusan akun dengan konfirmasi autentikasi ulang |

Kategori waktu awal: kerja, belajar, kesehatan, spiritual, keluarga/personal, hiburan, tidur, perjalanan, makan, lainnya. Kategori waktu memiliki flag counts_as_productive yang dapat diatur pengguna. Kategori keuangan awal: makanan, transportasi, tempat tinggal, tagihan, kesehatan, pendidikan, belanja, hiburan, lainnya; kategori pemasukan terpisah. Perubahan flag produktif berlaku untuk entri baru; setiap time entry menyimpan snapshot flag untuk stabilitas laporan historis.

### 5.2 Dashboard (DASH)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| DASH-01 | Ringkasan hari ini | Tampilkan waktu produktif, waktu tercatat, task selesai/total, pengeluaran, pemasukan, dan budget tersisa jika tersedia |
| DASH-02 | Jadwal dan aktivitas berjalan | Jadwal terurut berdasarkan waktu, tombol mulai aktivitas, serta timer aktif yang dapat dipulihkan setelah refresh |
| DASH-03 | Visualisasi ringkas | Distribusi waktu per kategori, pengeluaran per kategori, progres target; empty state jika belum ada data |
| DASH-04 | Quick add | Input task, waktu manual, transaksi dengan navigasi minimum; hasil tersimpan dan dashboard diperbarui |

### 5.3 Daily Planner & Task (PLAN)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| PLAN-01 | CRUD task | Judul wajib; tanggal, kategori, prioritas low/medium/high, catatan, estimasi menit, deadline opsional |
| PLAN-02 | Time blocking | Start/end terjadwal wajib berurutan; konflik jadwal memberi peringatan namun dapat disimpan setelah konfirmasi |
| PLAN-03 | Status task | pending, in_progress, completed, cancelled; status completed menyimpan completed_at; dapat dibuka kembali |
| PLAN-04 | Tampilan | Daftar harian, kalender mingguan/bulanan; navigasi tanggal; filter kategori dan status |
| PLAN-05 | Hubungkan tracker | Timer dapat dimulai dari task; beberapa sesi dapat terkait satu task; menghentikan timer tidak otomatis menyelesaikan task |
| PLAN-06 | Penjadwalan ulang | Task dapat dipindah tanggal; status dan log waktu historis dipertahankan; task belum selesai yang lewat ditandai overdue secara turunan |

Task tanpa jam tetap muncul pada tanggal rencana. Task tanpa tanggal masuk Inbox. Estimasi tidak otomatis menjadi waktu aktual. Recurrence sederhana untuk kebiasaan/rutinitas pada rilis 2, bukan MVP.

### 5.4 Time Tracker (TIME)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| TIME-01 | Start timer dari task atau aktivitas bebas | Satu timer running/paused per user; start ganda lintas tab ditolak server |
| TIME-02 | Pause/resume/stop | Waktu jeda tidak dihitung; perubahan status tercatat secara persisten; reload tidak mengulang timer |
| TIME-03 | Input manual | Judul, kategori, start/end; end > start; tidak boleh waktu mendatang; overlap dengan segmen aktual ditolak |
| TIME-04 | Activity log | Daftar sesi harian dengan durasi dan sumber manual/timer; sesi selesai dapat dikoreksi atau dihapus dengan konfirmasi |
| TIME-05 | Lintas tengah malam | Durasi dialokasikan berdasarkan bagian interval yang masuk masing-masing hari lokal; tidak menduplikasi total |
| TIME-06 | Timer lama | Peringatan sesi berjalan lebih dari 8 jam, dapat dikoreksi setelah stop; tidak dihentikan diam-diam |

Aturan: simpan waktu absolut UTC. Timer menggunakan timestamp server dan segmen start/end, bukan jumlah tick JavaScript. UI menampilkan elapsed berdasarkan timestamp dan jeda. Operasi start/pause/resume/stop dilakukan atomik dengan lock per user. Sesi paused masih dianggap sesi aktif. Jika resume akan menabrak catatan manual yang telah ada, tolak atau minta koreksi; validasi segmen pada stop juga wajib. Sesi aktif tidak dapat diedit/dihapus sebelum stop. Laporan final menghitung sesi selesai saja; dashboard boleh menampilkan provisional live time secara terpisah. Koreksi sesi bertimer mengganti segmen dengan interval aktual yang dikonfirmasi (dapat terdiri dari beberapa segmen), tetap tanpa overlap. Untracked = panjang periode lokal yang telah berlalu dikurangi durasi aktual tercatat, bukan waktu tidak produktif.

State machine: idle → running → paused → running; running/paused → stopped. Start membuat session dan segment; pause menutup segment; resume membuat segment baru; stop menutup segment jika running. Request retry tidak membuat sesi/segmen ganda.

### 5.5 Financial Management (FIN)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FIN-01 | Wallet | Nama, tipe cash/bank/e-wallet/savings, opening balance dan tanggal awal; saldo dihitung dari ledger |
| FIN-02 | Expense/income | Nominal positif, wallet, kategori yang sesuai tipe, tanggal/waktu, catatan opsional; saldo berubah atomik |
| FIN-03 | Transfer antar wallet | Wallet asal/tujuan berbeda dan milik user; satu record transfer menghasilkan debit/kredit atomik; tidak masuk income/expense |
| FIN-04 | Koreksi transaksi | Edit/delete terkonfirmasi; saldo dan laporan dihitung ulang; transfer tidak dapat diubah hanya satu sisi |
| FIN-05 | Riwayat transaksi | Filter periode, kategori, wallet, tipe; pencarian catatan; pagination; total mengikuti filter |
| FIN-06 | Arsip wallet | Riwayat dipertahankan; arsip tidak menerima transaksi baru; hanya saldo nol yang dapat diarsipkan |

Aturan: IDR dalam integer rupiah (BIGINT), tidak menggunakan floating point; nominal transaksi > 0. Saldo awal boleh nol/negatif dan bukan pemasukan. Saldo negatif diberi peringatan tetapi tidak diblokir karena aplikasi merupakan pencatat, bukan sistem pembayaran. Transaksi dapat dibackdate setelah atau pada tanggal saldo awal wallet; transaksi aktual tidak boleh bertanggal mendatang. Transfer ke tabungan bukan pengeluaran dan tidak dihitung sebagai pendapatan. Biaya transfer dicatat sebagai expense terpisah. Tidak menyimpan PIN bank, kredensial bank, atau data kartu. Saldo sumber = opening_balance + income − expense + transfer masuk − transfer keluar. Semua pengeditan memvalidasi kepemilikan kategori dan wallet. Perubahan saldo awal dibatasi jika sudah terdapat transaksi; koreksi dilakukan lewat mekanisme penyesuaian saldo yang dicatat dan dikecualikan dari cash flow (tipe adjustment, bertanda positif/negatif, dengan alasan wajib).

### 5.6 Budget Management (BUD)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| BUD-01 | Budget keseluruhan dan kategori | Nominal > 0; periode daily/weekly/monthly; satu budget per scope/periode; periode start/end dihitung berdasarkan timezone |
| BUD-02 | Penggunaan budget | Expense aktual pada periode/scope terkait; transfer, opening balance, adjustment dikecualikan |
| BUD-03 | Indikator batas | <80% normal, 80–<100% warning, >=100% tercapai/terlampaui; sisa negatif ditampilkan jika overspend |
| BUD-04 | Periode independen | Budget historis disimpan; perubahan periode berjalan tidak mengubah periode sebelumnya; tidak ada carry-over otomatis di MVP |

Budget kategori tidak otomatis ditambahkan ke budget keseluruhan karena dapat menyebabkan double count. Tampilkan masing-masing secara independen. Jika budget belum dibuat, persentase dan sisa ditampilkan sebagai belum diatur. Tidak memblokir pencatatan pengeluaran yang melampaui budget.

### 5.7 Reports & Analytics (REP)
| ID | Requirement | Acceptance criteria |
|---|---|---|
| REP-01 | Daily report | Waktu per kategori, planned vs actual, task completion, income/expense/net cash flow, budget |
| REP-02 | Weekly report | Default Senin–Minggu, tren per hari dan perbandingan dengan minggu sebelumnya |
| REP-03 | Monthly report | Bulan kalender, distribusi waktu/keuangan, tren harian, perbandingan bulan sebelumnya |
| REP-04 | Custom range | Tanggal awal/akhir inklusif di UI; backend memakai interval [start, end); filter kategori/wallet jika relevan |
| REP-05 | Integritas laporan | Semua laporan dihitung dari sumber data yang sama dengan dashboard; perubahan data langsung tercermin |
| REP-06 | Export (P1) | CSV detail dan rekap; PDF ringkasan; filter sama dengan tampilan; formula injection dicegah pada CSV |

Definisi metrik:
- Recorded time = jumlah durasi segmen aktual selesai yang berada dalam periode.
- Productive time = recorded time dengan snapshot counts_as_productive=true.
- Productive share = productive time / recorded time × 100; jika denominator nol, N/A.
- Productive target achievement = productive time / target periode × 100; target harian dijumlahkan pada hari yang relevan; dapat >100%. Simpan riwayat target harian dengan tanggal efektif.
- Planned time = durasi time block atau estimasi task tanpa blok (bukan keduanya); interval blok diiris ke periode. Konflik jadwal diberi peringatan karena total planning dapat lebih besar dari kapasitas waktu.
- Actual vs planned per task = total segmen terkait task dalam periode vs rencana task dalam periode. Aktivitas bebas ditampilkan sebagai unplanned.
- Task completion rate = jumlah task berstatus completed yang tanggal rencananya dalam periode / seluruh task terjadwal non-cancelled pada periode × 100. Ini metrik current-state; perubahan task dapat memperbarui laporan historis. Jika tidak ada task, N/A.
- Expense = jumlah expense, income = jumlah income; net cash flow = income − expense. Transfer dan adjustment dikecualikan; saldo wallet dilaporkan terpisah.
- Budget usage = expense sesuai scope / budget × 100.
- Percentage change = (current − previous) / previous × 100; previous=0 → N/A, bukan infinity.
- Periode berjalan dibandingkan dengan bagian periode sebelumnya yang setara jumlah hari lokal (dibatasi panjang periode sebelumnya), diberi label period-to-date; bulan/minggu penuh dibandingkan periode penuh.
- Durasi hari dihitung dari batas tanggal timezone (termasuk DST bila berlaku). Data sumber UTC; pengelompokan berdasarkan preferensi timezone aktif; perubahan timezone dapat menggeser pengelompokan historis dan harus diberi peringatan. Budget historis menyimpan batas UTC dan timezone saat dibuat.

### 5.8 Goal & Habit (GOAL/HAB, Rilis 2)
- GOAL-01: CRUD target dengan nama, tipe time/savings/task/manual, periode, nilai target, unit, kategori/wallet relevan, status active/achieved/archived. Target >0. Time goal membaca segmen aktual; savings goal menggunakan kenaikan saldo wallet tabungan dari baseline periode (transfer neto, adjustment tidak dihitung); task goal menghitung task completed_at dalam periode; manual goal mencatat progress event. Tampilkan nilai aktual dan persentase, tidak menyamakan transfer dengan pendapatan.
- HAB-01: Habit harian atau hari tertentu dalam minggu, check/uncheck per tanggal lokal; satu record per habit per tanggal. Tidak boleh check tanggal mendatang.
- HAB-02: Completion rate = hari terjadwal yang selesai / hari terjadwal yang sudah berlalu termasuk hari ini; streak mengikuti hari terjadwal, bukan hari yang tidak dijadwalkan. Simpan versi jadwal efektif agar perubahan tidak mengubah histori.
- HAB-03: Reminder opsional dengan persetujuan notifikasi, jam lokal, kemampuan snooze dan disable; kegagalan pengiriman tidak mengubah status habit.

### 5.9 Personal Insight (INS, Rilis 2–3)
Rilis 2 menggunakan aturan deterministik: pencapaian target waktu, kategori budget mendekati batas, kenaikan pengeluaran, aktivitas tidak sesuai rencana. Setiap insight menyebut periode, nilai, basis perbandingan, dan saran. Jika data tidak memadai, jangan membuat klaim. Rilis 3 boleh menggunakan LLM dengan persetujuan eksplisit pengguna, minimisasi data, opsi opt-out; tidak mengirim kredensial atau data mentah sensitif tanpa persetujuan. Korelasi waktu dan pengeluaran tidak boleh dilabeli hubungan sebab akibat. AI tidak melakukan transaksi atau perubahan data tanpa aksi pengguna.

## 6. User journey utama
Morning: buka dashboard → susun task dan time block → mulai aktivitas. During day: start/pause/resume/stop atau input manual → catat transaksi → cek budget. Evening: review waktu tercatat, planning vs actual, dan transaksi → selesaikan/reschedule task. Weekly/monthly: buka Reports → evaluasi distribusi dan tren → sesuaikan target/budget.

## 7. UI/UX requirements
- Mobile-first, responsive untuk 360px, 768px, 1440px; desktop sidebar dan mobile bottom navigation.
- Visual minimalis, whitespace cukup, warna netral; biru untuk waktu, hijau untuk finance, ungu untuk goals; warning dan error tidak disampaikan hanya dengan warna.
- Light/dark mode; komponen konsisten; format angka IDR (Rp85.000) dan durasi (2j 30m).
- Form quick add: nominal/nama atau judul terlebih dahulu; default tanggal saat ini; kategori terakhir opsional; tombol simpan dengan loading state dan pencegahan double submit.
- Dashboard: kartu waktu produktif, pengeluaran, task, budget; jadwal hari ini, timer aktif, distribusi waktu, transaksi terbaru.
- Planner: kalender/agenda; Tracker: timer menonjol, activity log; Finance: saldo, transaksi, budget; Reports: period selector, summary cards, chart, tabel.
- Semua halaman memiliki loading, empty, error dan success states. Konfirmasi penghapusan dan aksi koreksi berisiko. Navigasi keyboard, label input, focus terlihat, kontras WCAG 2.2 AA sebagai target.

## 8. Technical architecture (usulan)
- Frontend: React + TypeScript + Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query, Recharts, FullCalendar.
- Backend: Laravel REST API, PHP versi yang kompatibel dengan Laravel yang dipilih; Laravel Sanctum session cookie untuk SPA same-origin. Validasi server melalui Form Requests, authorization via Policies, service layer untuk timer/ledger/reporting.
- Database: MySQL 8.x yang didukung; migrations dan seeders. Redis opsional untuk queue/reminder tahap lanjut; bukan syarat MVP.
- Deployment: monorepo frontend/backend, Nginx serving SPA + /api reverse proxy atau routing PHP-FPM, HTTPS, environment terpisah. PWA manifest, service worker untuk aset statis saja; jangan cache API keuangan/privat.
- Testing: PHPUnit/Pest untuk API, Vitest untuk frontend, Playwright untuk end-to-end. Pilih versi kompatibel dan pin lockfile; verifikasi dokumentasi resmi saat implementasi, jangan mengasumsikan versi terbaru.

```mermaid
flowchart LR
 U[User desktop/mobile] --> F[React PWA]
 F -->|HTTPS /api/v1| B[Laravel API]
 B --> D[(MySQL)]
 B -. Rilis 2 .-> Q[Queue / Notifications]
```

Struktur repo:
```
lifemetric/
  frontend/
    src/features/{auth,dashboard,planner,tracker,finance,reports,settings}/
    src/components/ src/lib/ src/routes/
  backend/
    app/Models/ app/Services/ app/Policies/ app/Http/
    database/migrations/ database/seeders/ tests/
  docs/PRD.md
  docs/API.md
  docs/DECISIONS.md
  AGENTS.md
  .env.example
  README.md
```

## 9. Logical database design
Semua tabel domain memiliki id, user_id (atau ownership yang diturunkan dan divalidasi melalui parent), created_at, updated_at. Gunakan FK, indexes, constraints dan transaksi DB. Nama tabel/kolom berikut adalah baseline, bukan DDL final.

| Table | Kolom inti |
|---|---|
| users | name, email unique, password, email_verified_at |
| user_settings | user_id unique, timezone, locale, week_start, theme |
| time_targets | user_id, effective_date, target_minutes; unique user/date |
| activity_categories | name, color, counts_as_productive, archived_at |
| tasks | category_id, title, notes, planned_date nullable, planned_start_at nullable, planned_end_at nullable, estimated_minutes nullable, due_at, priority, status, completed_at |
| time_sessions | task_id nullable, category_id, title, source, state, productive_snapshot, stopped_at |
| time_segments | session_id, started_at, ended_at nullable |
| active_timers | user_id unique, session_id unique; row exists only while running/paused |
| wallets | name, type, opening_balance, opening_date, archived_at |
| finance_categories | name, type income/expense, color, archived_at |
| transactions | type income/expense/transfer/adjustment, amount integer positive, wallet_id, destination_wallet_id nullable, category_id nullable, adjustment_direction nullable, occurred_at, notes |
| budgets | category_id nullable, scope_key non-null, period_type, starts_at, ends_at, timezone, amount |
| goals (P1) | type, title, target_value, unit, category_id/wallet_id nullable, baseline, period_start/end, status |
| goal_progress_events (P1) | goal_id, value, occurred_at, notes |
| habits (P1) | name, archived_at |
| habit_schedules (P1) | habit_id, effective_date, weekdays, reminder_time |
| habit_logs (P1) | habit_id, local_date, completed_at; unique habit/date |
| notifications (P1) | type, data, read_at |
| idempotency_keys | user_id, route, key, request_hash, response metadata, expires_at |

Index utama: transactions(user_id, occurred_at), tasks(user_id, planned_date), time_sessions(user_id,state), time_segments(session_id, started_at), budgets(user_id,scope_key,period_type,starts_at) unique. Gunakan scope_key='overall' atau category identifier untuk menghindari unique nullable MySQL. Satu transfer disimpan satu record dengan wallet asal dan tujuan; ledger diturunkan dari kedua sisi. Semua saldo dan agregat bersumber dari transaksi, bukan angka yang diedit bebas. Tidak perlu tabel laporan pada MVP. Category archive mempertahankan FK. Untuk penghapusan akun, hapus data domain dengan transaksi/pekerjaan terkontrol dan dokumentasikan retensi backup.

## 10. API contract baseline
Prefix `/api/v1`. JSON, ISO 8601 timestamps, integer amount, durasi dalam detik untuk perhitungan. Pagination konsisten; validation error 422, unauthorized 401, resource milik user lain 404, state conflict 409, rate limit 429. Response error menyertakan code/message/errors. Jangan menerima user_id dari client untuk ownership.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | /auth/register, /auth/login, /auth/logout | Authentication |
| POST | /auth/forgot-password, /auth/reset-password | Reset |
| GET/PATCH | /me, /settings | Profil dan settings |
| GET/POST | /activity-categories, /finance-categories | List/create kategori |
| PATCH | /activity-categories/{id}, /finance-categories/{id} | Edit/archive |
| GET/POST | /tasks | List/create task |
| GET/PATCH/DELETE | /tasks/{id} | Detail/update/delete |
| GET | /timer/active | Sesi aktif |
| POST | /timer/start, /timer/pause, /timer/resume, /timer/stop | State transition |
| GET/POST | /time-sessions | Log/input manual |
| PATCH/DELETE | /time-sessions/{id} | Koreksi sesi selesai |
| GET/POST | /wallets | List/create wallet |
| PATCH | /wallets/{id} | Edit/archive |
| GET/POST | /transactions | List/create transaksi/transfer |
| PATCH/DELETE | /transactions/{id} | Koreksi |
| GET/POST | /budgets | List/create |
| PATCH/DELETE | /budgets/{id} | Edit/delete |
| GET | /dashboard?date=YYYY-MM-DD | Ringkasan |
| GET | /reports/time, /reports/finance, /reports/overview | start_date/end_date, optional filters |
| GET/POST/PATCH/DELETE | /goals, /habits (P1) | CRUD sesuai resource |
| PUT/DELETE | /habits/{id}/logs/{date} (P1) | Check/uncheck idempotent |
| GET | /exports/{type} | Ekspor data pribadi; CSV/PDF laporan P1 |
| DELETE | /me | Hapus akun dengan reauthentication |

Contoh transaksi: `{"type":"expense","wallet_id":1,"category_id":2,"amount":25000,"occurred_at":"2026-12-14T12:00:00+07:00","notes":"Makan siang"}`. Timer start: `{"title":"Belajar","category_id":3,"task_id":null}`. Operasi create dan timer menerima Idempotency-Key; key yang sama dengan payload berbeda ditolak 409. Task yang memiliki log waktu tidak dihapus secara destruktif: batalkan/arsipkan atau lepaskan relasi dengan konfirmasi, mempertahankan log aktual. Detail kontrak dan payload lain ditulis di docs/API.md saat fase terkait.

## 11. Non-functional requirements
- Security: HTTPS, secure HttpOnly session cookies, CSRF protection, rate limiting login, password hashing standar framework, validation, output escaping, secrets hanya server, least privilege DB. CORS restrictive; jangan menyimpan token di localStorage. Uji IDOR dan relasi silang user pada seluruh resource.
- Privacy: tidak mengirim data finansial ke AI/analytics pihak ketiga secara default; log tanpa payload sensitif; ekspor data milik user, delete account, kebijakan retensi. Backup terenkripsi dan restore diuji; usulan retensi backup 30 hari, dapat disesuaikan kebutuhan.
- Reliability: transaksi atomik, retry aman, validasi race condition, error tidak menghasilkan data parsial. Target backup harian, RPO 24 jam, RTO 4 jam (target awal, harus diuji).
- Performance: target p95 API CRUD <500 ms, laporan bulanan <1.5 detik pada staging dengan 10.000 transaksi dan 10.000 segmen per user, 20 pengguna simultan; ukur, jangan klaim sebelum pengujian.
- Accessibility: keyboard, screen reader labels, responsive, kontras; chart mempunyai tabel/teks alternatif.
- Observability: structured logs, request ID, health check, error tracking tanpa informasi sensitif.

## 12. Development roadmap — urutan kerja AI agent
Jangan mengerjakan semua fase sekaligus. Setiap fase berakhir dengan migration, implementasi, test, dokumentasi, review dan acceptance gate. Jangan melanjutkan bila gate gagal.

| Fase | Pekerjaan | Gate penerimaan |
|---|---|---|
| 0 — Foundation | Setup repo, environment, DB, CI, UI shell, routing, design tokens, manifest | Frontend/backend berjalan, health check dan test dasar lulus, README dapat diikuti |
| 1 — Auth & master | Register/login/reset, user settings, kategori, policy, seed | Dua user terisolasi; auth dan CRUD kategori lulus; arsip aman |
| 2 — Planner | Task, agenda, kalender, status, filters | Task CRUD, conflict warning, reschedule, status test lulus |
| 3 — Tracker | State machine, lock, segments, manual input, log, dashboard timer | Reload, multi-tab race, pause, overlap, midnight dan retry test lulus |
| 4 — Finance | Wallet, income/expense/transfer, adjustment, budget | Ledger seimbang, edit/delete aman, budget akurat, ownership test lulus |
| 5 — Dashboard & Reports | Agregasi, daily/weekly/monthly/custom, charts, quick add, ekspor data akun dan penghapusan | Semua KPI cocok data uji; timezone, zero denominator, empty state lulus |
| 6 — MVP hardening | E2E, responsive, audit security, PWA, deployment, backup/restore | Semua P0 lulus, tidak ada defect kritis, HTTPS, backup restore teruji |
| 7 — Growth (Rilis 2) | Goals, habits, rule-based insight, reminder, report export | Progress otomatis, streak, export dan opt-in notification lulus |
| 8 — Intelligence (Rilis 3) | AI insight, integrasi kalender, evaluasi native Flutter/offline sync | Persetujuan pengguna, privasi, validasi insight dan test integrasi lulus |

## 13. Minimum acceptance test scenarios
| ID | Skenario | Expected result |
|---|---|---|
| T01 | User A meminta transaksi user B | 404; data tidak bocor |
| T02 | Timer 08:00–09:00, pause 30 menit, resume 09:30–10:00 | 90 menit aktual |
| T03 | Timer berjalan lalu refresh | Timer tetap berdasarkan timestamp server |
| T04 | Dua request start bersamaan | Hanya satu sesi aktif |
| T05 | Input manual overlap segmen | Ditolak; interval yang bersinggungan tepat di batas boleh |
| T06 | Aktivitas 23:30–00:30 | 30 menit masing-masing tanggal |
| T07 | Saldo awal Rp1.000.000, expense Rp85.000, income Rp200.000 | Saldo Rp1.115.000; net cash flow Rp115.000 |
| T08 | Transfer Rp100.000 dari A ke B | A turun Rp100.000, B naik Rp100.000; total saldo dan cash flow tidak berubah |
| T09 | Hapus/koreksi transfer | Kedua sisi terkoreksi atomik |
| T10 | Budget Rp150.000, expense Rp85.000 | Sisa Rp65.000; usage 56,67% |
| T11 | Expense Rp160.000 pada budget Rp150.000 | Sisa −Rp10.000; status overspend |
| T12 | Tanpa task/aktivitas/budget | N/A untuk rasio tanpa denominator; empty state, bukan error |
| T13 | Minggu/bulan berakhir di tengah sesi | Hanya durasi dalam periode dihitung |
| T14 | POST retry dengan idempotency key sama | Tidak ada transaksi/segmen ganda |
| T15 | PWA offline | Aset shell tersedia; operasi tulis memberi pesan gagal, tidak mengklaim tersimpan |
| T16 | Arsip kategori yang punya riwayat | Laporan lama tetap tersedia |
| T17 | Pengguna mengubah data historis | Saldo, dashboard, laporan diperbarui konsisten |
| T18 | Ekspor dan hapus akun | Hanya data user sendiri; penghapusan sesuai kebijakan, sesi dicabut |

## 14. Product success metrics (usulan awal)
- Pengguna dapat mencatat expense biasa dalam ≤15 detik pada usability test.
- Pengguna dapat memulai timer dalam ≤3 interaksi dari dashboard.
- 100% kasus uji ledger dan agregasi waktu kritis lulus.
- Ukur hari aktif, frekuensi review mingguan, dan kelengkapan pencatatan melalui data lokal atau telemetry opt-in; tetapkan target retensi setelah baseline tersedia. Tidak ada pengumpulan telemetry eksternal default.

## 15. AI Coding Agent instructions
Salin dokumen ini sebagai `docs/PRD.md`. Gunakan instruksi berikut sebagai baseline `AGENTS.md`:

> You are a senior full-stack engineer building LifeMetric. Read docs/PRD.md before making changes. Implement only the requested phase. Inspect the repository first; do not recreate working code or change the agreed stack without documenting the reason. Use existing conventions. Plan files, migrations, APIs, UI and tests before coding. Enforce authorization and data integrity on the server. Implement real persistence, not mock-only UI. Never hardcode secrets or real user data. Pin compatible dependencies and use official documentation. Write unit, feature and end-to-end tests appropriate to the phase. Run relevant lint, type checks, migrations on a disposable/test database, builds and tests. Never run destructive database commands against production. Update README/API/DECISIONS and list changed files, test commands/results, known limitations and acceptance criteria. Do not claim tests pass unless executed. Stop after the current phase and report whether its acceptance gate passed. If a requirement is ambiguous, choose a reversible minimal default and document it; ask the owner before changing core business rules, privacy boundaries, or destructive behavior.

### Definition of done per phase
1. Requirements mapped to implementation and tests.
2. UI uses real API and handles loading/error/empty states.
3. Migrations apply cleanly on test DB; seed data is dummy only.
4. Authorization, validation and data integrity tests pass.
5. Lint, typecheck, build and relevant E2E pass; evidence included.
6. Documentation updated, no secrets committed, limitations disclosed.

### First prompt to agent
> Read docs/PRD.md. Implement Phase 0 only. First inspect the repository and propose a concise implementation plan. Then create the React TypeScript frontend and Laravel backend if not present, configure a local MySQL development/test setup, same-origin API integration, base responsive navigation, design tokens, PWA shell, health check, lint/test/CI configuration, and .env.example. Verify dependency compatibility using official docs. Do not implement business modules yet. Run checks and report results against the Phase 0 acceptance gate. Stop after Phase 0.

### Next-phase prompt template
> Read docs/PRD.md and docs/DECISIONS.md. Inspect the completed previous phase and verify its acceptance gate. Implement Phase [N] only, including persistence, APIs, frontend, validations and tests. Preserve existing functionality. Run relevant checks, update documentation, summarize changed files and actual test results, and stop after reporting the phase acceptance gate.

## 16. Open decisions for owner
- Final name/branding and whether product is personal-only or publicly distributed.
- Hosting, email delivery provider, domain and backup destination.
- Final UI language options and defaults; IDR only for MVP is a proposal.
- Whether offline transaction entry, recurring tasks and calendar integration should be promoted earlier.
- Final retention/deletion policy and legal review if offered publicly.

These decisions do not block Phase 0 except hosting decisions affecting deployment. MVP is complete only after Phase 6 acceptance gate; goals/habits and AI insight remain subsequent releases unless reprioritized.
