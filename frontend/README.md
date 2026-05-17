# H-Mate Frontend

Frontend utama H-Mate yang dibangun dengan Next.js 16 App Router dan React 19. Repo ini menangani landing page, autentikasi user, dashboard, tes minat bakat, konsultasi karier, generator roadmap, serta API routes internal untuk menyimpan data user ke PostgreSQL.

## Fitur Utama

- Landing page H-Mate dengan CTA registrasi, login, dan eksplorasi fitur
- Autentikasi berbasis session dengan `iron-session`, Google OAuth, dan verifikasi email via Resend
- Onboarding karier wajib setelah login/register untuk memilih minat karier awal
- Tes minat bakat AI dan penyimpanan hasil tes ke database
- Dashboard user untuk melihat profil, aktivitas, roadmap, dan AI summary
- Konsultasi karier berbasis chat
- Generator roadmap karier dan progress tracking
- Endpoint internal untuk rating summary, testimonial, conversation history, dan visitor tracking

## Tech Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Drizzle ORM + Neon PostgreSQL
- `iron-session` untuk session auth
- Anthropic SDK untuk generate roadmap di API route internal
- Framer Motion, Sonner, Lucide React

## Struktur Project

```text
src/
├─ app/                # halaman UI dan Next.js API routes
│  ├─ api/             # auth, profile, roadmaps, test results, ratings, visitors, dll.
│  ├─ dashboard/       # dashboard user
│  ├─ konsultasi/      # chat konsultasi karier
│  ├─ login/           # halaman login
│  ├─ onboarding/      # perkenalan minat karier awal
│  ├─ register/        # halaman register
│  ├─ roadmap/         # generator dan detail roadmap
│  └─ tes-minat/       # tes minat bakat
├─ components/         # komponen UI reusable
├─ context/            # provider global
├─ lib/                # auth, db, schema, dan API client
└─ proxy.js            # proteksi route login/register/dashboard
```

## Prasyarat

- Node.js 20+
- npm
- Database PostgreSQL yang dapat diakses melalui `DATABASE_URL`
- Backend H-Mate berjalan dan dapat diakses dari `NEXT_PUBLIC_API_URL`
- `ANTHROPIC_API_KEY` aktif untuk endpoint generator roadmap internal

## Environment Variables

Salin file contoh lalu isi nilainya:

```bash
cp .env.example .env
```

Variabel yang dipakai aplikasi:

| Variable | Wajib | Keterangan |
| --- | --- | --- |
| `DATABASE_URL` | Ya | Koneksi PostgreSQL untuk Drizzle dan Next.js API routes |
| `SESSION_SECRET` | Ya | Secret untuk cookie session `iron-session` |
| `NEXT_PUBLIC_API_URL` | Ya | Base URL backend Express, dipakai oleh client dan build Docker |
| `ANTHROPIC_API_KEY` | Ya | Dipakai oleh `src/app/api/roadmaps/generate/route.js` |
| `GOOGLE_CLIENT_ID` | Opsional | Client ID OAuth Google |
| `GOOGLE_CLIENT_SECRET` | Opsional | Client secret OAuth Google |
| `GOOGLE_REDIRECT_URI` | Opsional | Callback Google OAuth, contoh `http://localhost:3001/api/auth/google/callback` |
| `NEXT_PUBLIC_APP_URL` | Ya production | Base URL publik untuk link verifikasi email |
| `RESEND_API_KEY` | Ya production | API key Resend untuk email verification |
| `EMAIL_FROM` | Ya production | Sender Resend, harus dari domain yang sudah verified |

## Menjalankan Secara Lokal

1. Install dependency:

```bash
npm install
```

2. Siapkan file environment:

```bash
cp .env.example .env
```

3. Push schema database terbaru:

```bash
npm run db:push
```

Migration `0006_onboarding_gate.sql` menambahkan status onboarding user untuk flow P1-M1.

4. Jalankan development server di port `3001` agar cocok dengan fallback CORS backend:

```bash
npm run dev -- --port 3001
```

5. Buka aplikasi di `http://localhost:3001`.

## Scripts

| Command | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan Next.js dev server |
| `npm run build` | Build production |
| `npm run start` | Menjalankan hasil build production |
| `npm run lint` | Menjalankan ESLint |
| `npm run db:generate` | Generate migration Drizzle |
| `npm run db:push` | Push schema ke database |
| `npm run db:studio` | Membuka Drizzle Studio |

## Halaman dan API Penting

### UI routes

- `/` - landing page H-Mate
- `/login` dan `/register` - autentikasi user
- `/verify-email` - status dan kirim ulang verifikasi email
- `/onboarding` - gate perkenalan minat karier sebelum dashboard
- `/dashboard` - ringkasan profil, roadmap, dan aktivitas
- `/tes-minat` - tes minat bakat
- `/konsultasi` - chat konsultasi karier
- `/roadmap` dan `/roadmap/[id]` - generate dan lihat roadmap

### Next.js API routes

- `/api/auth/*` - login, logout, register, Google OAuth, verify email, current user
- `/api/onboarding` - baca status onboarding dan simpan minat karier awal
- `/api/profile` dan `/api/profile/ai-summary` - profil dan summary AI
- `/api/conversations/*` - simpan dan ambil riwayat percakapan
- `/api/test-results/save` - simpan hasil tes
- `/api/roadmaps/*` - generate, simpan, ambil, dan update roadmap
- `/api/ratings` dan `/api/testimonials` - feedback dan testimonial
- `/api/visitors` - visitor tracking sederhana untuk admin

## Modular Development Plan

H-Mate dikembangkan bertahap seperti sistem modular. Setiap modul harus bisa diuji dan didemo sendiri sebelum lanjut ke modul berikutnya.

### Phase 1 - Foundation

| Modul | Status | Keterangan |
| --- | --- | --- |
| `P1-M1` Auth and Onboarding Gate | Selesai | Login/register sekarang mengarah ke onboarding jika user belum memilih minat karier |
| `P1-M2` Career Focus Profile Extension | Berikutnya | Memperluas profil karier dari data onboarding, tes, roadmap, dan aktivitas |
| `P1-M3` Gamification Core Schema | Belum mulai | XP, coins, level, streak, trophy, dan activity timestamps |
| `P1-M4` Interest-Derived Course Shell | Belum mulai | Struktur career path, course, chapter, lesson, quiz berbasis minat karier |
| `P1-M5` API Baseline and Dashboard Contract | Belum mulai | API ringkasan dashboard untuk web dan Android companion |

### P1-M1 Validation

- User baru setelah register diarahkan ke `/onboarding`
- User login yang belum onboarding diarahkan ke `/onboarding`
- User yang belum onboarding tidak bisa masuk `/dashboard`
- User yang sudah onboarding diarahkan dari `/onboarding` ke `/dashboard`
- Minat karier awal disimpan ke `user_profiles.interests`
- Status selesai onboarding disimpan di `users.onboarding_completed`

## AI Stack Direction

Untuk modul AI berikutnya, semua integrasi AI baru sebaiknya memakai format OpenAI SDK-compatible.

- Development: `9Router` local proxy di `localhost:20128`
- Production: Gemini Flash API
- Tujuan: adapter AI bisa ditukar tanpa mengganti kontrak aplikasi
- Catatan: P1-M1 belum menambah AI call baru

## Docker

Frontend dapat dijalankan dari Dockerfile bawaan repo ini.

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_URL=http://localhost:3000 \
  -t h-mate-frontend .

docker run --rm \
  --env-file .env \
  -p 3001:3001 \
  h-mate-frontend
```

Catatan:

- Dockerfile mengekspose port `3001`
- `NEXT_PUBLIC_API_URL` perlu diberikan saat build image agar URL backend tersedia di bundle frontend
- Database tidak dibundel di repo ini; gunakan PostgreSQL eksternal

## Quality Check

```bash
npm run lint
```

Saat ini belum ada automated test suite terpisah di `package.json`.
