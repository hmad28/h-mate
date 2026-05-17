# H-Mate

H-Mate adalah platform AI bimbingan karier yang membantu user memahami minat, memilih arah karier, membuat roadmap, berkonsultasi dengan AI, dan memantau progress belajar. Project ini terdiri dari frontend Next.js sebagai aplikasi utama dan backend Express sebagai layanan AI berbasis Gemini.

Dokumen scope produk, struktur fitur, pages, API, database, gamification, dan rencana production 24 jam ada di [PROJECT_SCOPE.md](./PROJECT_SCOPE.md).

## Ringkasan Project

H-Mate dirancang sebagai career operating system untuk pelajar, mahasiswa, dan early-career user. Alur utamanya adalah:

1. User membuat akun dan login.
2. User mengisi onboarding minat karier.
3. User mengikuti tes minat bakat.
4. Sistem menyimpan hasil tes dan membuat rekomendasi karier.
5. User dapat generate roadmap karier.
6. User dapat konsultasi karier lewat AI chat.
7. Dashboard menampilkan profil, ringkasan AI, rekomendasi, roadmap, dan progress.

Landing page terbaru juga sudah menampilkan arah gamification product: XP, level, daily quest, career quest map, rank kompetitif, dan course berbasis jalur karier. Bagian ini masih visual-only untuk preview fitur mendatang.

## Tujuan Aplikasi

- Membantu user mengambil keputusan karier dengan data minat, skill, dan aktivitas.
- Mengubah hasil tes menjadi rekomendasi karier yang praktis.
- Membuat roadmap belajar yang dapat dijalankan bertahap.
- Memberikan konsultasi AI yang mempertimbangkan konteks user.
- Menyiapkan fondasi gamifikasi agar proses belajar terasa lebih konsisten dan menarik.

## Fitur Utama

### Fitur yang sudah tersedia

- Landing page premium dengan light/dark theme toggle.
- Register dengan email + username + password, verifikasi email via Resend, login, logout, Google OAuth, dan session auth menggunakan `iron-session`.
- Onboarding minat karier setelah registrasi/login.
- Tes minat bakat berbasis AI.
- Penyimpanan hasil tes ke PostgreSQL.
- Dashboard user untuk profil, ringkasan AI, rekomendasi karier, roadmap, dan aktivitas.
- AI summary berbasis profil, hasil tes, dan riwayat percakapan.
- Konsultasi karier berbasis chat.
- Generate dan simpan roadmap karier.
- Progress tracking roadmap.
- Rating dan feedback untuk AI summary.
- Testimonial dan visitor tracking sederhana.

### Preview fitur mendatang

- XP, coins, level, dan rank.
- Daily quest untuk aktivitas belajar harian.
- Career quest map seperti gameplay path.
- Course path berbasis minat karier.
- Competitive leaderboard.
- AI hint berbasis course/progress aktif.

## Arsitektur

```text
H-Mate/
+-- frontend/                 # Next.js 16 App Router, UI, session auth, API routes, DB access
|   +-- src/app/              # Pages dan API routes
|   +-- src/components/       # Komponen UI reusable
|   +-- src/context/          # Provider global, termasuk theme
|   +-- src/hooks/            # Hook auth dan helper client
|   +-- src/lib/              # Auth, DB, schema, migrations, API client
|   +-- Dockerfile            # Image production frontend
+-- backend/                  # Express API untuk integrasi AI Gemini
|   +-- server.js             # Route dan logic utama backend
|   +-- Dockerfile            # Image production backend
+-- docker-compose.yml        # Orkestrasi frontend + backend
+-- README.md                 # Dokumentasi project utama
```

## Tech Stack

### Frontend

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Drizzle ORM
- Neon PostgreSQL
- `iron-session` untuk session auth
- Framer Motion untuk animasi
- Lucide React untuk icon
- Sonner untuk toast
- Anthropic SDK dan Google Generative AI SDK

### Backend

- Node.js
- Express 5
- `@google/genai` untuk Gemini
- `cors`
- `express-rate-limit`
- `dotenv`
- `nodemon` untuk development

### Database

- PostgreSQL
- Drizzle schema dan migrations
- Data utama: users, user_profiles, conversations, test_results, roadmaps, roadmap_progress, career_summaries, summary_ratings.

## Struktur Halaman Frontend

| Route | Fungsi |
| --- | --- |
| `/` | Landing page H-Mate |
| `/login` | Login user |
| `/register` | Registrasi user |
| `/verify-email` | Status dan kirim ulang verifikasi email |
| `/onboarding` | Pengisian minat karier awal |
| `/dashboard` | Ringkasan profil, rekomendasi, AI summary, dan roadmap |
| `/tes-minat` | Tes minat bakat |
| `/konsultasi` | Chat konsultasi karier |
| `/roadmap` | Generate roadmap |
| `/roadmap/[id]` | Detail roadmap tersimpan |

## API Frontend Penting

| Endpoint | Fungsi |
| --- | --- |
| `/api/auth/register` | Registrasi user dengan email, username, dan password |
| `/api/auth/verify-email` | Verifikasi email dari link inbox |
| `/api/auth/resend-verification` | Kirim ulang link verifikasi email |
| `/api/auth/login` | Login user dengan email/username dan password |
| `/api/auth/google/start` | Mulai Google OAuth login |
| `/api/auth/google/callback` | Callback Google OAuth |
| `/api/auth/logout` | Logout user |
| `/api/auth/me` | Ambil session user aktif |
| `/api/onboarding` | Simpan dan ambil status onboarding |
| `/api/profile` | Ambil dan update profil user |
| `/api/profile/ai-summary` | Generate ringkasan AI profil user |
| `/api/conversations/save` | Simpan percakapan konsultasi |
| `/api/conversations/load` | Ambil riwayat percakapan |
| `/api/gamification/summary` | Ambil XP, coins, level, rank, daily quest, course path, dan leaderboard |
| `/api/gamification/quest/progress` | Tambah progress daily quest dan klaim reward jika selesai |
| `/api/test-results/save` | Simpan hasil tes minat |
| `/api/roadmaps/generate` | Generate roadmap karier |
| `/api/roadmaps/save` | Simpan roadmap |
| `/api/roadmaps/[id]` | Ambil detail roadmap tersimpan |
| `/api/roadmaps/progress/update` | Update progress roadmap |
| `/api/ratings` | Simpan dan ambil rating AI summary |
| `/api/testimonials` | Testimonial |
| `/api/visitors` | Visitor tracking |

## API Backend Penting

| Endpoint | Fungsi |
| --- | --- |
| `GET /health` | Health check backend |
| `POST /api/konsultasi` | Chat konsultasi karier |
| `POST /api/generate-questions` | Generate pertanyaan tes minat |
| `POST /api/analyze-results` | Analisis hasil tes |
| `POST /api/roadmap/mini-test` | Generate mini test roadmap |
| `POST /api/roadmap/analyze-mini-test` | Analisis mini test roadmap |
| `POST /api/roadmap/generate` | Generate roadmap karier |
| `POST /api/roadmap/next-steps` | Rekomendasi langkah lanjutan |
| `POST /api/roadmap/consultation` | Konsultasi lanjutan roadmap |

## Environment Variables

### Root `.env`

Dipakai oleh `docker-compose.yml`.

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
FRONTEND_HOST_PORT=80
BACKEND_HOST_PORT=3000
NINE_ROUTER_BASE_URL=https://your-9router-host/v1
NINE_ROUTER_MODEL=your-model-name
```

### Frontend `.env`

```env
DATABASE_URL=postgresql://...
SESSION_SECRET=your-session-secret-minimum-32-chars
NEXT_PUBLIC_API_URL=http://localhost:3000
ANTHROPIC_API_KEY=your-anthropic-api-key
NINE_ROUTER_API_KEY=your-9router-api-key
NINE_ROUTER_BASE_URL=https://your-9router-host/v1
NINE_ROUTER_MODEL=your-model-name
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:3001/api/auth/google/callback
NEXT_PUBLIC_APP_URL=http://localhost:3001
RESEND_API_KEY=your-resend-api-key
EMAIL_FROM=H-Mate <noreply@yourdomain.com>
```

Catatan auth:

- Email/password memakai verifikasi email via Resend sebelum user bisa login.
- Google OAuth dianggap verified jika Google mengirim `email_verified=true`.
- Untuk production, `EMAIL_FROM` wajib memakai domain yang sudah diverifikasi di Resend.

### Backend `.env`

```env
PORT=3000
FRONTEND_URL=http://localhost:3001
GEMINI_API_KEY=your-gemini-api-key
NINE_ROUTER_API_KEY=your-9router-api-key
NINE_ROUTER_BASE_URL=https://your-9router-host/v1
NINE_ROUTER_MODEL=your-model-name
```

Catatan AI provider:

- Jika `NINE_ROUTER_API_KEY` dan `NINE_ROUTER_BASE_URL` tersedia, backend memakai 9router/OpenAI-compatible chat completions.
- Jika 9router belum tersedia, backend fallback ke `GEMINI_API_KEY`.
- Frontend roadmap generator juga mendukung 9router dan fallback ke Anthropic.

## Cara Menjalankan Lokal

### 1. Jalankan backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend berjalan di:

```text
http://localhost:3000
```

### 2. Jalankan frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run db:push
npm run dev -- --port 3001
```

Frontend berjalan di:

```text
http://localhost:3001
```

## Cara Menjalankan dengan Docker Compose

Isi `.env` di root project terlebih dahulu:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
FRONTEND_HOST_PORT=80
BACKEND_HOST_PORT=3000
```

Lalu jalankan:

```bash
docker compose up --build
```

Service:

- Frontend: `http://localhost`
- Backend: `http://localhost:3000`

## Scripts Penting

### Frontend

| Command | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan Next.js dev server |
| `npm run build` | Build production |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | Menjalankan ESLint |
| `npm run db:generate` | Generate migration Drizzle |
| `npm run db:push` | Push schema ke database |
| `npm run db:studio` | Membuka Drizzle Studio |

### Backend

| Command | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan Express dengan nodemon |
| `npm start` | Menjalankan Express dengan Node.js |
| `npm test` | Placeholder, belum ada test suite aktif |

## Status Modul Pengembangan

| Modul | Status | Keterangan |
| --- | --- | --- |
| Auth dan session | Selesai | Email/password auth, Google OAuth, logout, dan current user |
| Onboarding gate | Selesai | User diarahkan ke onboarding sebelum dashboard |
| Tes minat bakat | Selesai | Generate pertanyaan, analisis, dan simpan hasil |
| Dashboard | Selesai | Menampilkan profil, rekomendasi, summary, roadmap, dan aktivitas |
| Roadmap generator | Selesai | Generate, simpan, detail, dan progress tracking |
| Konsultasi AI | Selesai | Chat konsultasi karier berbasis backend AI |
| Rating AI summary | Selesai | Rating disimpan berbasis user session |
| Gamification core | Selesai MVP | XP, level, coins, rank, dan reward tersimpan di database |
| Daily quest | Selesai MVP | Quest harian bisa diprogress dan memberi XP/coins |
| Course path | Selesai MVP | Career path tersimpan per user dari minat karier |
| Leaderboard | Selesai MVP | Ranking mingguan MVP dari total XP user |

## Perbaikan Terbaru dari Review

| Area | Perbaikan |
| --- | --- |
| Ratings API | `userId` sekarang diambil dari session via `getCurrentUser()`, bukan dari input client |
| Roadmap detail API | Dynamic `params` Next 16 sudah di-`await` sebelum membaca `id` |
| AI summary | Riwayat percakapan membaca field `message`, sesuai schema `conversations` |
| Dashboard career matches | Dashboard membaca `match_percentage` dan `reason` dari hasil tes |
| Migration age | Kolom `age` ditambahkan dengan default sebelum dibuat `NOT NULL` |
| Docker lockfile | Frontend lockfile tidak lagi diabaikan agar Docker build konsisten |
| Landing UI | Default theme light dengan toggle dark, header lebih profesional, dan upcoming features dibuat sebagai app gameplay preview |
| Gamification MVP | Menambahkan `gamification_profiles`, `daily_quests`, `course_progress`, API gamification, dan dashboard real-time |
| AI Provider | Backend dan roadmap generator siap memakai 9router/OpenAI-compatible API lewat env VPS |

## Validasi Terakhir

Validasi yang dipakai selama pengembangan UI terbaru:

```bash
cd frontend
npm run lint
npm run build
```

Status terakhir:

- `npm run lint`: pass
- `npm run build`: pass

Catatan warning yang masih muncul tetapi tidak menghentikan build:

- `baseline-browser-mapping` data sudah lebih dari dua bulan.
- Next.js mendeteksi multiple lockfiles dan melakukan root inference.

## Catatan Keamanan dan Operasional

- API yang membaca data user harus selalu mengambil user dari session server-side.
- Data user sensitif seperti profil, AI summary, rating, roadmap, dan conversation history tidak boleh bergantung pada `userId` dari request body/query client.
- Backend Express memiliki rate limit untuk route `/api`.
- `SESSION_SECRET`, `DATABASE_URL`, `ANTHROPIC_API_KEY`, dan `GEMINI_API_KEY` tidak boleh di-commit.
- Fitur gamification yang tampil di landing page saat ini masih preview visual, belum menambah data production baru.

## Kesimpulan

H-Mate sudah memiliki fondasi full-stack yang cukup lengkap untuk aplikasi bimbingan karier: autentikasi, onboarding, tes minat, AI summary, konsultasi, roadmap, dan dashboard. Arah pengembangan berikutnya adalah memperkuat gamification core, course path berbasis minat, leaderboard, dan dashboard contract agar pengalaman belajar karier terasa lebih aktif, personal, dan berkelanjutan.
