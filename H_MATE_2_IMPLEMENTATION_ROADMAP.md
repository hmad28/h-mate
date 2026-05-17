# H-Mate 2.0 Implementation Roadmap / Roadmap Implementasi

## 1. Delivery Philosophy / Filosofi Delivery

H-Mate 2.0 sebaiknya dibangun secara bertahap, bukan sekaligus. Setiap tahap harus menghasilkan loop produk yang bisa diuji.

Prinsip delivery:

- build one product loop at a time,
- verify before scaling,
- prioritize clarity and momentum over feature volume.

## 2. Main Delivery Goal

Tujuan implementasi awal:

> User bisa masuk, memilih arah karier, mendapatkan roadmap, menjalankan quest belajar pertama, mendapat reward, lalu kembali lagi besok.

## 3. Suggested Delivery Phases

## Phase 0 — Foundation Alignment

Goal:

- menyamakan visi produk,
- merapikan arsitektur dasar,
- menyiapkan docs, schema, dan domain boundaries.

Deliverables:

- master plan,
- user flow,
- API structure,
- DB blueprint,
- gamification design,
- implementation roadmap.

## Phase 1 — Career Identity MVP

Goal:

- user bisa register, onboarding, assessment, dan memilih target role.

Features:

- auth,
- onboarding,
- assessment,
- career match result,
- target role confirmation.

Success criteria:

- user baru bisa sampai ke target role selection tanpa friksi besar.

## Phase 2 — Roadmap Engine MVP

Goal:

- user yang sudah pilih target role bisa dapat roadmap.

Features:

- roadmap generation,
- roadmap detail,
- roadmap phase visualization,
- next-step summary.

Success criteria:

- setiap user punya 1 roadmap aktif yang masuk akal.

## Phase 3 — Skill Quest Forge MVP

Goal:

- skill gap roadmap berubah jadi quest yang bisa dijalankan.

Features:

- AI quest forge,
- node map,
- lesson content,
- quiz structure,
- quest progress.

Success criteria:

- user bisa menjalankan minimal 1 skill quest dari awal sampai satu node selesai.

## Phase 4 — Gamification Core MVP

Goal:

- semua action inti memberi progress yang terlihat.

Features:

- XP,
- coins,
- level,
- rank,
- daily mission,
- streak.

Success criteria:

- setelah 1 lesson + 1 quiz, user melihat progress profile berubah.

## Phase 5 — AI Coach MVP

Goal:

- user tidak stuck saat belajar.

Features:

- AI coach chat,
- hint per lesson,
- context-aware assistance,
- reflection prompt.

Success criteria:

- coach bisa menjawab berdasarkan role target + quest aktif + lesson context.

## Phase 6 — Dashboard and Retention Loop

Goal:

- user selalu tahu aksi hari ini.

Features:

- dashboard/camp,
- active phase,
- active quest,
- daily mission widget,
- quick coach entry,
- pull-to-refresh/live sync.

Success criteria:

- dashboard menjawab “what should I do next?” dengan jelas.

## Phase 7 — Proof of Work and Readiness

Goal:

- sistem mulai bergerak dari belajar ke bukti dan kesiapan.

Features:

- portfolio missions,
- submission tracking,
- readiness summary,
- interview prep starter.

Success criteria:

- user punya output nyata, bukan cuma completion stats.

## Phase 8 — Premium and Scale Features

Goal:

- buka monetization dan scale UX.

Features:

- premium difficulty/advanced quests,
- premium streak freeze,
- subscription/billing,
- banners/images,
- richer analytics,
- leaderboards,
- trophies.

## Phase 9 — Realtime Coach and Advanced AI

Goal:

- conversational AI naik kelas.

Features:

- voice coach,
- realtime sessions,
- interview simulation,
- advanced coaching memory.

## 4. V1 Scope Recommendation

V1 fokus ke loop inti berikut:

- auth,
- onboarding,
- assessment,
- career match,
- target role selection,
- roadmap generation,
- quest generation,
- lesson + quiz,
- XP/coins/level/rank,
- daily mission,
- dashboard,
- AI coach chat.

## 5. V1 Non-Goals

Yang belum wajib di V1:

- full voice AI coach,
- large-scale leaderboard system,
- institution/class mode,
- advanced analytics dashboard,
- mentor marketplace,
- native portfolio review engine.

## 6. Suggested Engineering Workstreams

### Workstream A — Product Core

- onboarding
- assessment
- career matching
- target role

### Workstream B — Roadmap and Quest Engine

- roadmap generation
- quest forge
- lesson structure
- quiz structure

### Workstream C — Progress System

- reward ledger
- gamification profile
- daily missions
- streak/rank

### Workstream D — AI Layer

- roadmap prompts
- quest prompts
- lesson prompts
- coach prompts
- schema validation

### Workstream E — UX Layer

- dashboard
- quest map
- lesson UI
- result and reward feedback

## 7. QA / Verification Priorities

Verifikasi utama per phase:

### Career identity

- onboarding tersimpan,
- assessment result valid,
- target role tidak conflict.

### Roadmap

- roadmap generated format stabil,
- phase dan skill gap konsisten.

### Quest system

- quest relevan ke phase aktif,
- lesson order benar,
- quiz bisa dikerjakan.

### Rewards

- no duplicate grants,
- level update benar,
- daily mission claim aman.

### Coach

- coach tahu context user,
- coach tidak menjawab terlalu generic.

## 8. Product Readiness Milestones

### Milestone 1

User reaches target role selection.

### Milestone 2

User receives roadmap.

### Milestone 3

User completes first lesson + quiz.

### Milestone 4

User completes first quest.

### Milestone 5

User returns next day for daily mission.

### Milestone 6

User completes first roadmap phase.

## 9. Suggested Documentation Delivery Order

Urutan pengerjaan dokumentasi/technical planning:

1. Master plan
2. User flow
3. Project structure
4. API structure
5. Database schema
6. Gamification system
7. Implementation roadmap

## 10. Suggested Build Strategy

Jika tim kecil atau solo build:

### Stage A

- stabilkan web/backend dulu,
- validasi journey inti.

### Stage B

- ekstrak mobile-first UX,
- pertahankan service layer.

### Stage C

- tambahkan AI-heavy features bertahap.

## 11. Summary

Implementasi H-Mate 2.0 harus mengikuti prioritas produk: clarity first, execution second, expansion later. Jangan lompat ke fitur sosial, voice, atau premium sebelum loop career-to-quest-to-progress terbukti sehat.
