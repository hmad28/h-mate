# H-Mate Project Scope

Last updated: 2026-05-14

## 1. Ringkasan Konsep

H-Mate adalah Career Growth OS untuk pelajar, mahasiswa, dan early-career user di Indonesia. Aplikasi ini menggabungkan tes minat berbasis AI, konsultasi karier, roadmap belajar, dan gamification agar user tidak hanya tahu "cocoknya kerja apa", tetapi juga punya jalur belajar yang bisa dijalankan setiap hari.

Konsep baru H-Mate:

- AI career companion yang paham profil, hasil tes, dan riwayat konsultasi user.
- Career path yang berubah menjadi quest map, bukan daftar belajar biasa.
- Gamification dengan XP, coins, level, rank, streak, daily quest, dan leaderboard.
- Course path berbasis jalur karier yang dipilih user.
- Dashboard sebagai game hub personal setelah user daftar.

Positioning singkat:

> H-Mate membantu user menemukan arah karier, lalu menjaga mereka tetap konsisten belajar lewat quest, XP, rank, dan AI guidance.

## 2. Masalah yang Diselesaikan

User muda sering mengalami:

- Bingung memilih jurusan, skill, atau arah karier.
- Sulit menerjemahkan minat menjadi langkah belajar yang konkret.
- Cepat kehilangan motivasi setelah mendapat rekomendasi karier.
- Belajar dari banyak sumber tanpa sistem progress yang jelas.
- Butuh konsultasi personal, tetapi biaya mentor manusia tidak selalu terjangkau.

H-Mate menjawab masalah ini dengan:

- Tes minat dan rekomendasi karier berbasis AI.
- Roadmap belajar yang dibuat sesuai target role.
- Daily quest supaya user punya aksi harian yang kecil dan jelas.
- Gamification agar progress terasa hidup.
- Konsultasi AI yang bisa menjawab pertanyaan lanjutan.

## 3. Target User

| Segment | Kebutuhan utama | Contoh use case |
| --- | --- | --- |
| Siswa SMP/SMA | Eksplorasi minat dan jurusan | "Aku suka menggambar dan membantu orang, cocoknya jurusan apa?" |
| Mahasiswa | Arah karier dan skill plan | "Aku kuliah komunikasi, bisa masuk karier apa saja?" |
| Fresh graduate | Roadmap menuju role pertama | "Aku mau jadi digital marketer, mulai dari mana?" |
| Career switcher awal | Peta belajar dan motivasi | "Aku mau pindah ke bidang desain, skill apa dulu?" |

## 4. Value Proposition

### Untuk user

- Dapat rekomendasi karier yang personal.
- Dapat roadmap belajar yang lebih jelas.
- Bisa tanya AI saat bingung mengambil keputusan.
- Bisa melihat progress lewat XP, level, rank, dan quest.
- Belajar terasa seperti menjalankan misi, bukan membaca daftar tugas.

### Untuk hackathon/demo

- Konsep kuat: AI + education + career + gamification.
- Produk terlihat aktif, bukan hanya chatbot.
- Ada full-stack flow: auth, database, AI, dashboard, progress, leaderboard.
- Ada cerita demo yang mudah dipahami juri.

## 5. Product Pillars

| Pillar | Deskripsi | Modul terkait |
| --- | --- | --- |
| Discover | User memahami minat, kekuatan, dan arah karier | Onboarding, tes minat, AI summary |
| Decide | User memilih target karier dan roadmap | Roadmap generator, career matches |
| Do | User menjalankan aksi harian | Daily quest, course path, roadmap progress |
| Stay motivated | User tetap konsisten | XP, coins, level, rank, leaderboard |
| Reflect | User bisa bertanya dan mengevaluasi progress | Konsultasi AI, AI hint, ratings |

## 6. Product Flow Utama

```text
Register/Login
  -> Onboarding minat
  -> Tes minat bakat
  -> AI analisis karier
  -> Dashboard/game hub
      -> XP, level, coins, rank
      -> Daily quest
      -> Course path
      -> Leaderboard
  -> Generate roadmap
  -> Track roadmap progress
  -> Konsultasi AI
  -> Reward XP/coins dari aktivitas
```

## 7. Struktur Project

```text
H-Mate/
|-- README.md
|-- PROJECT_SCOPE.md
|-- package.json
|-- package-lock.json
|-- docker-compose.yml
|-- .env.example
|
|-- backend/
|   |-- server.js
|   |-- package.json
|   |-- package-lock.json
|   |-- Dockerfile
|   |-- .env.example
|   `-- README.md
|
`-- frontend/
    |-- package.json
    |-- package-lock.json
    |-- Dockerfile
    |-- next.config.js
    |-- drizzle.config.js
    |-- eslint.config.mjs
    |-- .env.example
    |
    |-- public/
    |   `-- images/
    |
    `-- src/
        |-- app/
        |   |-- page.js
        |   |-- layout.js
        |   |-- globals.css
        |   |-- login/page.js
        |   |-- register/page.js
        |   |-- onboarding/page.js
        |   |-- dashboard/page.js
        |   |-- tes-minat/page.js
        |   |-- konsultasi/page.js
        |   |-- roadmap/page.js
        |   |-- roadmap/[id]/page.js
        |   `-- api/
        |
        |-- components/
        |-- context/
        |-- hooks/
        `-- lib/
            |-- api.js
            |-- auth.js
            |-- db.js
            |-- gamification.js
            |-- schema.js
            `-- migrations/
```

## 8. Frontend Pages

| Route | Status | Tujuan | Catatan |
| --- | --- | --- | --- |
| `/` | Ready | Landing page | Menjelaskan H-Mate, preview gameplay, leaderboard teaser, CTA auth |
| `/login` | Ready | Masuk ke akun | Menggunakan session auth |
| `/register` | Ready | Buat akun baru | Setelah register diarahkan ke onboarding |
| `/onboarding` | Ready | Input minat awal | Menjadi dasar career focus dan course path |
| `/dashboard` | MVP ready | Game hub user | XP, coins, level, daily quest, course path, leaderboard |
| `/tes-minat` | Ready | Tes minat bakat | Generate question dari backend AI, simpan hasil |
| `/konsultasi` | Ready | AI chat karier | Riwayat chat bisa disimpan dan jadi konteks AI summary |
| `/roadmap` | Ready | Generate roadmap | Pilih target role/status lalu generate roadmap |
| `/roadmap/[id]` | Ready | Detail roadmap | Menampilkan roadmap tersimpan dan progress |

## 9. Frontend API Routes

### Auth

| Endpoint | Method | Fungsi | Auth |
| --- | --- | --- | --- |
| `/api/auth/register` | POST | Membuat user baru dengan email, username, password | No |
| `/api/auth/login` | POST | Login dengan email/username dan password | No |
| `/api/auth/google/start` | GET | Mulai Google OAuth flow | No |
| `/api/auth/google/callback` | GET | Callback Google OAuth dan create session | No |
| `/api/auth/logout` | POST | Logout user | Yes |
| `/api/auth/me` | GET | Mengambil user session aktif | Yes |

### Profile dan onboarding

| Endpoint | Method | Fungsi | Auth |
| --- | --- | --- | --- |
| `/api/onboarding` | GET | Cek status onboarding user | Yes |
| `/api/onboarding` | POST | Simpan minat, skill, preferensi kerja | Yes |
| `/api/profile` | GET | Ambil profil user | Yes |
| `/api/profile/ai-summary` | GET | Ambil AI summary aktif | Yes |
| `/api/profile/ai-summary` | POST | Generate AI summary baru | Yes |

### Conversation dan AI analysis

| Endpoint | Method | Fungsi | Auth |
| --- | --- | --- | --- |
| `/api/conversations/save` | POST | Simpan pesan konsultasi | Yes |
| `/api/conversations/load` | GET | Ambil riwayat konsultasi | Yes |
| `/api/analyze-conversation` | POST | Analisis percakapan untuk summary | Yes |

### Test result

| Endpoint | Method | Fungsi | Auth |
| --- | --- | --- | --- |
| `/api/test-results/save` | POST | Simpan hasil tes minat dan reward XP | Yes |

### Roadmap

| Endpoint | Method | Fungsi | Auth |
| --- | --- | --- | --- |
| `/api/roadmaps` | GET | Ambil daftar roadmap user | Yes |
| `/api/roadmaps/generate` | POST | Generate roadmap via AI provider | Yes |
| `/api/roadmaps/save` | POST | Simpan roadmap hasil generate | Yes |
| `/api/roadmaps/[id]` | GET | Ambil detail roadmap | Yes |
| `/api/roadmaps/progress/update` | POST | Update progress roadmap dan reward XP | Yes |

### Gamification

| Endpoint | Method | Fungsi | Auth |
| --- | --- | --- | --- |
| `/api/gamification/summary` | GET | Ambil profile XP, quest, course path, leaderboard | Yes |
| `/api/gamification/quest/progress` | POST | Tambah progress daily quest dan klaim reward jika selesai | Yes |

### Feedback dan analytics ringan

| Endpoint | Method | Fungsi | Auth |
| --- | --- | --- | --- |
| `/api/ratings` | GET | Ambil rating AI summary user | Yes |
| `/api/ratings` | POST | Simpan rating AI summary | Yes |
| `/api/testimonials` | GET | Ambil testimonial | No |
| `/api/visitors` | GET | Ambil data visitor | No/Admin later |
| `/api/visitors` | POST | Track visitor | No |
| `/api/visitors` | DELETE | Hapus data visitor | Admin later |

## 10. Backend Express API

Backend dipakai untuk AI task yang berdiri sebagai service terpisah. Provider utama bisa 9router/OpenAI-compatible di VPS. Fallback saat ini tersedia ke Gemini.

| Endpoint | Method | Fungsi | Output utama |
| --- | --- | --- | --- |
| `/health` | GET | Health check backend | status OK |
| `/api/konsultasi` | POST | Chat konsultasi karier | AI response |
| `/api/generate-questions` | POST | Generate pertanyaan tes minat | JSON questions |
| `/api/analyze-results` | POST | Analisis hasil tes minat | personality, career matches |
| `/api/roadmap/mini-test` | POST | Generate mini test roadmap | JSON questions |
| `/api/roadmap/analyze-mini-test` | POST | Analisis mini test roadmap | recommended jobs |
| `/api/roadmap/generate` | POST | Generate roadmap lengkap | phases, skills, resources |
| `/api/roadmap/next-steps` | POST | Saran langkah berikutnya | next steps, skill gaps |
| `/api/roadmap/consultation` | POST | Konsultasi spesifik roadmap | AI response |

## 11. Database Schema

| Table | Fungsi | Relasi penting |
| --- | --- | --- |
| `users` | Akun user, email, auth provider, status onboarding | Root entity |
| `user_profiles` | Minat, skill, work preferences, AI summary | `user_id -> users.id` |
| `conversations` | Riwayat chat konsultasi | `user_id -> users.id` |
| `test_results` | Hasil tes minat dan AI analysis | `user_id -> users.id` |
| `career_summaries` | Summary karier historis | `user_id -> users.id` |
| `summary_ratings` | Rating user terhadap AI summary | `user_id -> users.id` |
| `roadmaps` | Roadmap tersimpan | `user_id -> users.id` |
| `roadmap_progress` | Progress phase dan skill roadmap | `roadmap_id -> roadmaps.id` |
| `roadmap_consultations` | Chat terkait roadmap spesifik | `roadmap_id -> roadmaps.id` |
| `gamification_profiles` | XP, coins, level, rank, streak | `user_id -> users.id` |
| `daily_quests` | Quest harian user | `user_id -> users.id` |
| `course_progress` | Career course path user | `user_id -> users.id` |

## 12. Gamification System

Gamification hanya aktif untuk user yang sudah daftar/login. Landing page hanya menampilkan preview visual agar calon user memahami arah produk.

### Player profile

| Field | Deskripsi |
| --- | --- |
| `xp` | Total experience point user |
| `coins` | Mata uang reward internal |
| `level` | Level user dari total XP |
| `rank` | Bronze, Silver, Gold, Platinum, Diamond |
| `streak` | Konsistensi aktivitas harian |
| `lastActiveDate` | Tanggal aktivitas terakhir |

### Level formula

```text
XP_PER_LEVEL = 500
level = floor(total_xp / 500) + 1
```

### Rank threshold

| Rank | Minimum XP |
| --- | ---: |
| Bronze | 0 |
| Silver | 600 |
| Gold | 1500 |
| Platinum | 3000 |
| Diamond | 5000 |

### Reward event

| Event | Trigger | Reward |
| --- | --- | --- |
| `onboarding` | User menyelesaikan onboarding | 80 XP + 20 coins |
| `test_completed` | User menyimpan hasil tes minat | 120 XP + 40 coins |
| `conversation_saved` | User menyimpan chat konsultasi | 15 XP + 5 coins |
| `roadmap_progress` | User update progress roadmap | 60 XP + 15 coins |
| Daily quest complete | User menyelesaikan 2 lesson harian | 50 XP + 20 coins |

### Daily Quest MVP

Daily quest default:

```text
Title: Complete 2 focused lessons
Target: 2
Reward: 50 XP + 20 coins
```

Behavior:

- Quest dibuat otomatis per user per tanggal.
- Progress bertambah lewat endpoint `/api/gamification/quest/progress`.
- Jika progress mencapai target, reward langsung diklaim.
- Quest completion juga membuka node berikutnya di course path.

### Course Path MVP

Course path dibuat dari minat atau career match user.

Default node:

1. Career Fit
2. Core Skill Sprint
3. Portfolio Mission
4. Interview Lab
5. Career League

Status node:

- `done`: node selesai.
- `active`: node sedang dikerjakan.
- `locked`: node belum terbuka.

## 13. AI System

### Provider strategy

| Area | Provider | Catatan |
| --- | --- | --- |
| Backend consultation/test/roadmap | 9router jika env tersedia | OpenAI-compatible `/chat/completions` |
| Backend fallback | Gemini | Dipakai jika 9router belum diaktifkan |
| Frontend roadmap generator | 9router jika env tersedia | Fallback ke Anthropic |

### Environment variables

Backend:

```env
NINE_ROUTER_API_KEY=
NINE_ROUTER_BASE_URL=
NINE_ROUTER_MODEL=
GEMINI_API_KEY=
FRONTEND_URL=
```

Frontend:

```env
DATABASE_URL=
SESSION_SECRET=
NEXT_PUBLIC_API_URL=
NINE_ROUTER_API_KEY=
NINE_ROUTER_BASE_URL=
NINE_ROUTER_MODEL=
ANTHROPIC_API_KEY=
```

### AI output requirements

AI endpoint yang menghasilkan data terstruktur harus:

- Meminta output pure JSON.
- Memvalidasi struktur sebelum dikirim ke client.
- Memiliki fallback parser untuk response yang mengandung markdown.
- Menolak input kosong atau format tidak valid.
- Menjaga rekomendasi karier lintas bidang, bukan hanya teknologi.

## 14. Main User Stories

### Auth dan onboarding

As a user, I want to create an account and fill my career interests so that H-Mate can personalize my dashboard.

Acceptance criteria:

- User bisa register dan login.
- User yang belum onboarding diarahkan ke onboarding.
- Onboarding menyimpan interests, skills, work preferences.
- User mendapat reward onboarding.

### Tes minat

As a user, I want to take an AI career interest test so that I can understand suitable career directions.

Acceptance criteria:

- Questions digenerate tanpa meminta umur atau data pribadi sensitif.
- User menjawab semua pertanyaan.
- AI menghasilkan personality type dan minimal 5 career recommendations.
- Hasil tersimpan di `test_results`.
- Dashboard membaca field `match_percentage` dan `reason`.
- User mendapat reward setelah hasil tersimpan.

### Dashboard/game hub

As a user, I want to see my career progress like a game so that I stay motivated to continue learning.

Acceptance criteria:

- Dashboard menampilkan level, XP, coins, rank, dan progress level.
- Dashboard menampilkan daily quest aktif.
- Dashboard menampilkan course path sesuai minat.
- Dashboard menampilkan leaderboard.
- Daily quest bisa diprogress secara visual dan tersimpan.

### Roadmap

As a user, I want to generate a roadmap for my target career so that I know what to learn step by step.

Acceptance criteria:

- User bisa memilih target role dan status.
- AI menghasilkan 3 sampai 5 phase roadmap.
- Roadmap bisa disimpan.
- Roadmap detail bisa dibuka via `/roadmap/[id]`.
- Progress roadmap bisa diupdate.
- Progress memberi reward XP/coins.

### Konsultasi AI

As a user, I want to ask career questions to AI so that I can decide next steps with context.

Acceptance criteria:

- User bisa chat dengan AI.
- Chat memakai bahasa Indonesia natural.
- Chat tidak hanya fokus ke teknologi.
- Conversation bisa disimpan.
- Saved conversation memberi reward kecil.

## 15. MVP Scope untuk 24 Jam

Target realistis untuk hackathon: demo harus terlihat seperti produk jadi, meskipun beberapa sistem masih MVP.

### Must ship

| Modul | Target 24 jam | Status saat ini |
| --- | --- | --- |
| Auth/session | Register, login, logout, current user | Ready |
| Onboarding | Simpan minat user | Ready |
| Tes minat | Generate, analyze, save | Ready |
| AI consultation | Chat dengan backend AI | Ready |
| Roadmap | Generate, save, progress | Ready |
| Gamification profile | XP, coins, level, rank | MVP ready |
| Daily quest | Quest harian dan reward | MVP ready |
| Course path | Node path berbasis minat | MVP ready |
| Leaderboard | Top users by XP | MVP ready |
| Landing | Gameplay preview + rank teaser | Visual ready |
| VPS deploy | Docker Compose + env production | Needs final setup |
| 9router | Env support | Needs real key/base URL |

### Should ship if time allows

- Better empty states for first-time user dashboard.
- More robust admin-only protection for visitor delete.
- Smoke test checklist documented with screenshots.
- Seed demo account and sample data for judge demo.

### Not in 24h scope

- Real payment system.
- Real course content marketplace.
- Real coin shop.
- Admin CMS.
- Full notification system.
- Full analytics dashboard.
- Mobile app native.

## 16. Production Readiness Checklist

### Environment

- Root `.env` exists for Docker Compose.
- `backend/.env` has `PORT`, `FRONTEND_URL`, and AI provider vars.
- `frontend/.env` has `DATABASE_URL`, `SESSION_SECRET`, `NEXT_PUBLIC_API_URL`, and AI provider vars.
- Google OAuth production needs `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and redirect URI registered in Google Cloud.
- `SESSION_SECRET` minimum 32 characters.
- No real secret committed to git.

### Database

- PostgreSQL production database ready.
- `frontend npm run db:push` executed against production database.
- Tables checked:
  - `users`
  - `user_profiles`
  - `test_results`
  - `conversations`
  - `roadmaps`
  - `roadmap_progress`
  - `gamification_profiles`
  - `daily_quests`
  - `course_progress`

### Build

- `cd frontend && npm run lint`
- `cd frontend && npm run build`
- `cd backend && node --check server.js`
- `docker compose up -d --build`
- Frontend health check returns HTML.
- Backend `GET /health` returns OK.

### Security minimum

- User-specific API reads user from session, not request body `userId`.
- Authenticated routes reject unauthenticated users.
- Backend has API rate limit.
- CORS allows production frontend origin only.
- AI keys live only in env.
- Database URL not exposed to browser.

### Demo safety

- Create one demo account before judging.
- Complete onboarding.
- Complete tes minat.
- Generate one roadmap.
- Complete one daily quest step.
- Prepare fallback screenshots in case AI provider is slow.

## 17. VPS Deployment Plan

Recommended simple production shape:

```text
Domain
  -> Nginx reverse proxy
      -> frontend container :3001
      -> backend container :3000
  -> PostgreSQL external service or VPS database
  -> 9router endpoint via env
```

### VPS setup steps

1. Buy Ubuntu VPS.
2. Point domain A record to VPS IP.
3. Install Docker and Docker Compose.
4. Install Nginx and Certbot.
5. Clone repository.
6. Create production env files:
   - `.env`
   - `frontend/.env`
   - `backend/.env`
7. Run DB push from frontend:

```bash
cd frontend
npm install
npm run db:push
```

8. Start containers:

```bash
docker compose up -d --build
```

9. Configure Nginx:
   - `/` proxies to frontend.
   - Backend can use subdomain `api.yourdomain.com` or direct port behind firewall.
10. Enable HTTPS with Certbot.
11. Run smoke tests.

### Recommended env mapping

Root `.env`:

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
FRONTEND_HOST_PORT=3001
BACKEND_HOST_PORT=3000
```

Backend `.env`:

```env
PORT=3000
FRONTEND_URL=https://yourdomain.com
NINE_ROUTER_API_KEY=...
NINE_ROUTER_BASE_URL=https://your-9router-host/v1
NINE_ROUTER_MODEL=...
GEMINI_API_KEY=...
```

Frontend `.env`:

```env
DATABASE_URL=postgresql://...
SESSION_SECRET=...
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NINE_ROUTER_API_KEY=...
NINE_ROUTER_BASE_URL=https://your-9router-host/v1
NINE_ROUTER_MODEL=...
ANTHROPIC_API_KEY=...
```

## 18. Demo Story untuk Laporan/Juri

Pitch flow:

1. "Masalahnya: banyak anak muda tahu harus belajar, tapi tidak tahu belajar apa dan susah konsisten."
2. "H-Mate mulai dari discovery: user daftar, isi minat, lalu tes minat AI."
3. "AI memberi rekomendasi karier lintas bidang, bukan hanya tech."
4. "Setelah itu H-Mate mengubah rekomendasi menjadi game hub."
5. "User punya level, XP, coins, rank, daily quest, dan course path."
6. "Kalau bingung, user bisa konsultasi AI yang paham konteks profilnya."
7. "Progress belajar memberi reward dan masuk leaderboard."
8. "Jadi H-Mate bukan hanya chatbot, tapi sistem pertumbuhan karier yang membuat user tetap jalan."

Demo sequence:

```text
Landing
  -> Register/Login
  -> Onboarding
  -> Tes Minat
  -> Dashboard
  -> Complete Daily Quest
  -> Generate Roadmap
  -> Konsultasi AI
  -> Leaderboard
```

## 19. Risk Register

| Risk | Impact | Mitigation |
| --- | --- | --- |
| AI provider lambat/down | Demo gagal generate | Siapkan 9router, fallback Gemini/Anthropic, dan demo data |
| DB migration mismatch | App error production | Pakai `db:push` untuk hackathon, cek table manual |
| VPS env salah | Frontend tidak bisa call backend | Buat env checklist dan smoke test |
| User baru dashboard kosong | Demo kurang menarik | Seed onboarding/test/roadmap untuk demo account |
| Leaderboard minim data | Kurang terasa kompetitif | Seed beberapa user demo jika waktu ada |
| AI output bukan JSON | Parsing error | Prompt pure JSON + fallback parser |
| Scope terlalu besar | Tidak selesai 24 jam | Fokus demo path, bukan semua nice-to-have |

## 20. Post-Hackathon Roadmap

### v1.1

- Quest variants per career path.
- Real lesson content per course node.
- Better leaderboard period: daily, weekly, all-time.
- Streak reset and streak freeze.
- Admin dashboard for content and analytics.

### v1.2

- AI-generated lesson plan per node.
- Portfolio missions and upload evidence.
- Mentor review or peer feedback.
- Coin shop for cosmetic badges.
- Notification/reminder system.

### v2.0

- Team/classroom mode for schools.
- Institution dashboard.
- Skill verification.
- Certificate generation.
- Native mobile app.

## 21. Success Metrics

### Hackathon metrics

- User can complete full demo flow in under 8 minutes.
- AI recommendation generated successfully.
- Dashboard shows real gamification state.
- Daily quest progress persists after refresh.
- Roadmap can be generated, saved, and opened.
- Production deployment accessible over HTTPS.

### Product metrics later

- Activation rate: user completes onboarding + test.
- Day 1 retention: user returns to dashboard.
- Quest completion rate.
- Roadmap generation rate.
- Consultation usage per active user.
- Leaderboard participation rate.

## 22. Current Engineering Notes

- Next.js App Router is the main application layer.
- Frontend API routes handle auth/session and direct database operations.
- Backend Express handles AI-heavy endpoints and provider fallback.
- Gamification logic is centralized in `frontend/src/lib/gamification.js`.
- Database schema is centralized in `frontend/src/lib/schema.js`.
- For hackathon production DB, prefer `npm run db:push` because latest gamification migration was added manually.
- Landing page preview is visual-only; real gamification is inside authenticated dashboard.
