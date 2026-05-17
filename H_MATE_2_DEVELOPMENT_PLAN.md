# H-Mate 2.0 Development Plan / Rencana Development

## 1. Purpose / Tujuan

Dokumen ini adalah **execution plan** untuk membangun H-Mate 2.0 sebagai produk **career-first** yang menggabungkan:

- career guidance dari H-Mate,
- AI-generated learning loop dari konsep course app,
- progression clarity dan delivery discipline dari konsep Duolingo-style AI app.

Fokus dokumen ini adalah **urutan build**, **milestone delivery**, **dependency antar domain**, **prioritas teknis**, dan **guardrail eksekusi** supaya development tidak melebar terlalu cepat.

## 2. Development Principle / Prinsip Development

H-Mate 2.0 tidak boleh dibangun sebagai kumpulan fitur terpisah. Development harus mengikuti beberapa prinsip inti:

- bangun satu product loop sehat dulu,
- validasi sebelum memperluas scope,
- pisahkan AI orchestration dari core business logic,
- prioritaskan system clarity dibanding feature volume,
- semua gamification harus tunduk ke career outcome,
- semua milestone harus menghasilkan sesuatu yang bisa diuji nyata.

Prinsip praktis:

- **identity before content**,
- **roadmap before quest scale**,
- **quest loop before retention optimization**,
- **retention before monetization expansion**,
- **proof-of-work before advanced AI polish**.

## 3. Final Product Loop to Build / Loop Produk yang Harus Dibangun

Loop produk utama yang menjadi target development:

```text
User masuk
-> onboarding
-> assessment
-> pilih target role
-> dapat roadmap
-> mulai skill quest
-> selesaikan lesson + quiz
-> dapat reward
-> lihat next step
-> kembali besok untuk daily mission
```

Semua phase development harus membantu menguatkan loop ini.

## 4. Delivery Strategy / Strategi Delivery

### Stage 1 — Validate Core Career Loop

Fokus:

- career identity,
- roadmap generation,
- first executable quest,
- first reward feedback.

Target:

- user tidak hanya “mendapat insight”, tetapi langsung masuk ke aksi belajar pertama.

### Stage 2 — Make Loop Repeatable

Fokus:

- dashboard,
- daily missions,
- streak,
- active quest continuity,
- coach assistance.

Target:

- user tahu apa yang harus dilakukan hari ini dan punya alasan untuk kembali.

### Stage 3 — Make Loop Valuable for Career Outcome

Fokus:

- portfolio missions,
- readiness summary,
- proof-of-work,
- interview prep starter.

Target:

- produk tidak berhenti di completion stats, tetapi bergerak ke bukti kesiapan nyata.

### Stage 4 — Scale and Monetize

Fokus:

- premium layers,
- richer analytics,
- leaderboard refinement,
- advanced AI features,
- realtime coach.

Target:

- memperbesar retention dan monetization setelah core loop sehat.

## 5. Execution Phases / Phase Eksekusi

## Phase 0 — Foundation Alignment

### Goal

Menyamakan arah produk dan menyiapkan fondasi struktur development.

### Main outputs

- master plan,
- user flow,
- project structure blueprint,
- API structure blueprint,
- database schema blueprint,
- gamification system blueprint,
- implementation roadmap,
- traceability map,
- development plan.

### Engineering focus

- tetapkan domain boundaries,
- pisahkan concern antara app, API, dan AI layer,
- definisikan naming dan object model utama,
- sepakati bentuk entity inti: user, career path, roadmap, quest, node, reward.

### Exit criteria

- semua dokumen inti tersedia,
- scope V1 jelas,
- non-goals jelas,
- team tahu urutan build.

## Phase 1 — Career Identity MVP

### Goal

Membuat user baru bisa masuk dan sampai ke target role selection tanpa friksi besar.

### Product scope

- auth,
- onboarding,
- assessment,
- career match result,
- target role confirmation.

### Engineering tasks

- build auth/session flow,
- create user profile onboarding persistence,
- build assessment question flow,
- create assessment submission handling,
- store match result snapshot,
- create active career path state.

### Data/domain dependencies

Butuh entity awal:

- `users`,
- `user_profiles`,
- `career_assessments`,
- `career_assessment_questions`,
- `career_assessment_answers`,
- `career_match_results`,
- `career_paths`.

### QA focus

- onboarding tersimpan benar,
- assessment submit aman,
- match result stabil,
- user hanya punya satu target role aktif,
- flow bisa dilalui dari awal sampai akhir.

### Exit criteria

- user baru berhasil sampai target role selection,
- target role tersimpan,
- state user siap dipakai roadmap generation.

## Phase 2 — Roadmap Engine MVP

### Goal

User yang sudah memilih target role bisa mendapat roadmap yang masuk akal dan bisa dipakai produk.

### Product scope

- roadmap generation,
- roadmap detail,
- roadmap phase visualization,
- next-step summary.

### Engineering tasks

- build roadmap generation contract,
- define strict roadmap schema,
- persist roadmap and phase breakdown,
- create active phase tracking,
- expose next-step summary API.

### Data/domain dependencies

Butuh entity:

- `roadmaps`,
- `roadmap_phases`,
- `roadmap_phase_skills`,
- `roadmap_progress`.

### AI layer dependencies

- prompt template untuk roadmap,
- parser untuk output roadmap,
- validation sebelum save,
- retry/fallback untuk generation errors.

### QA focus

- roadmap format stabil,
- phase ordering konsisten,
- skill gap tidak absurd,
- active phase bisa diquery,
- roadmap tetap terkait target role user.

### Exit criteria

- setiap user punya satu roadmap aktif,
- roadmap bisa jadi sumber next step,
- roadmap phase bisa dipakai untuk forge quest.

## Phase 3 — Skill Quest Forge MVP

### Goal

Mengubah roadmap phase menjadi quest belajar yang benar-benar bisa dijalankan.

### Product scope

- AI quest forge,
- node map,
- lesson content,
- basic quiz structure,
- quest progress.

### Engineering tasks

- build quest generation pipeline from phase skill gaps,
- create quest persistence,
- create node-level structure,
- create lesson delivery model,
- create quiz object and result handling,
- create quest progress summary.

### Data/domain dependencies

Butuh entity:

- `skill_quests`,
- `quest_nodes`,
- `quest_node_progress`,
- `quest_progress`,
- `lessons`,
- `quizzes`,
- `quiz_questions`,
- `quiz_attempts`.

### AI layer dependencies

- quest prompt templates,
- lesson prompt templates,
- quiz prompt templates,
- strict output schema per object,
- guardrail agar quest tetap terkait roadmap phase.

### QA focus

- quest relevan ke phase aktif,
- lesson order logis,
- quiz bisa dikerjakan,
- progress node update benar,
- reward double-grant belum terjadi.

### Exit criteria

- user bisa mulai satu quest,
- user bisa selesaikan minimal satu lesson + satu quiz,
- progress quest berubah nyata.

## Phase 4 — Gamification Core MVP

### Goal

Membuat semua action inti memberi progress yang terlihat dan aman secara sistem.

### Product scope

- XP,
- coins,
- level,
- rank,
- reward ledger,
- daily mission baseline,
- streak baseline.

### Engineering tasks

- create gamification profile state,
- build centralized reward grant service,
- add event ledger,
- define level/rank calculation,
- connect lesson/quiz/quest actions to reward events,
- build daily mission generation baseline,
- build streak update logic.

### Data/domain dependencies

Butuh entity:

- `gamification_profiles`,
- `gamification_events`,
- `daily_missions`,
- `trophies`,
- `user_trophies`.

### Critical integrity rules

- reward utama hanya untuk completion event yang valid,
- quiz reward tidak boleh dobel,
- mission claim harus idempotent,
- gamification summary harus bisa dihasilkan dari ledger/state secara konsisten.

### QA focus

- no duplicate grants,
- XP update benar,
- level/rank calculation benar,
- mission claim aman,
- streak update tidak conflict.

### Exit criteria

- setelah lesson + quiz, user melihat perubahan XP/coins/level,
- reward logic terpusat,
- daily motivation loop mulai hidup.

## Phase 5 — AI Coach MVP

### Goal

Mencegah user stuck saat belajar dan menjaga konteks karier tetap terasa.

### Product scope

- AI coach chat,
- lesson hint,
- quest-aware assistance,
- reflection prompt.

### Engineering tasks

- build coach context loader,
- load active role + roadmap + quest + lesson context,
- create coach message persistence,
- expose hint endpoint,
- build reflection submission flow.

### Data/domain dependencies

Butuh entity:

- `coach_conversations`,
- `weekly_reflections`.

### AI layer dependencies

- coach prompt template,
- hint prompt template,
- moderation / safety rules,
- payload limits,
- context truncation strategy.

### QA focus

- coach tidak terlalu generic,
- coach paham role target,
- hint relevan ke lesson aktif,
- reflection tersimpan dengan benar.

### Exit criteria

- coach bisa menjawab dengan context yang cukup,
- user punya bantuan saat macet,
- learning loop jadi lebih tahan friction.

## Phase 6 — Dashboard and Retention Loop

### Goal

Membuat user selalu tahu aksi hari ini dan mudah kembali ke flow aktif.

### Product scope

- dashboard/camp,
- active roadmap phase,
- active quest widget,
- daily mission widget,
- quick coach entry,
- progress summary.

### Engineering tasks

- build dashboard aggregation endpoint,
- show active quest and next node,
- show mission state and streak state,
- expose progress summary blocks,
- create “what should I do next?” surface.

### UX requirements

Dashboard harus menjawab dengan cepat:

- apa target saya,
- saya lagi di phase mana,
- quest apa yang aktif,
- apa aksi hari ini,
- apakah saya naik progress.

### QA focus

- dashboard state sinkron,
- active quest tidak salah tampil,
- mission status benar,
- next step jelas.

### Exit criteria

- dashboard menjadi pintu utama return session,
- user tahu apa yang harus dilakukan hari ini tanpa bingung.

## Phase 7 — Proof of Work and Readiness

### Goal

Menghubungkan progress belajar ke bukti hasil nyata.

### Product scope

- portfolio missions,
- submission tracking,
- readiness summary,
- interview prep starter.

### Engineering tasks

- create portfolio mission assignment model,
- build submission flow,
- create readiness score summary object,
- connect readiness to roadmap and quest completion,
- create feedback output structure.

### Data/domain dependencies

Butuh entity:

- `portfolio_missions`,
- `portfolio_submissions`,
- `readiness_profiles`.

### QA focus

- submission tersimpan benar,
- readiness summary tidak random,
- outcome punya hubungan jelas ke target role.

### Exit criteria

- user menghasilkan output nyata,
- produk mulai bergerak dari study app ke career execution system.

## Phase 8 — Premium and Scale Features

### Goal

Membuka monetization dan memperkaya retention/engagement layer.

### Product scope

- premium advanced quests,
- premium streak freeze,
- subscription/billing,
- richer analytics,
- leaderboard refinement,
- trophy expansion.

### Engineering tasks

- build entitlement checks,
- add checkout/subscription lifecycle,
- create premium gating rules,
- expand analytics events,
- refine leaderboard logic.

### QA focus

- premium gating tidak merusak free core loop,
- subscription state sinkron,
- leaderboard tidak bias dan tidak mudah diexploit.

### Exit criteria

- monetization jalan tanpa merusak produk dasar,
- scale features tetap secondary terhadap core career loop.

## Phase 9 — Realtime Coach and Advanced AI

### Goal

Menaikkan kualitas AI interaction setelah core product sehat.

### Product scope

- voice coach,
- realtime sessions,
- interview simulation,
- advanced coaching memory.

### Engineering tasks

- build realtime session token flow,
- create transcript handling,
- build interview scenario layer,
- manage voice/session lifecycle,
- define cost-control guardrails.

### QA focus

- latency acceptable,
- transcript reliable,
- coaching relevance tetap tinggi,
- cost per session terkendali.

### Exit criteria

- realtime AI menjadi value-add besar, bukan sekadar demo.

## 6. Workstream Plan / Rencana Workstream

## Workstream A — Product Core

Mencakup:

- auth,
- onboarding,
- assessment,
- career match,
- target role,
- dashboard state.

Urutan prioritas:

- Phase 1,
- lanjut support Phase 6.

## Workstream B — Roadmap and Quest Engine

Mencakup:

- roadmap generation,
- roadmap phase structure,
- quest forge,
- node map,
- lesson and quiz progression.

Urutan prioritas:

- Phase 2,
- Phase 3.

## Workstream C — Progress and Gamification

Mencakup:

- reward ledger,
- XP/coins/level/rank,
- daily missions,
- streak,
- trophies,
- leaderboard.

Urutan prioritas:

- Phase 4,
- expand Phase 6 and Phase 8.

## Workstream D — AI Systems

Mencakup:

- roadmap prompts,
- quest prompts,
- lesson prompts,
- quiz prompts,
- coach prompts,
- schema validation,
- parsing and fallback,
- provider abstraction.

Urutan prioritas:

- support Phase 2, 3, 5, and 9.

## Workstream E — Readiness and Outcome Layer

Mencakup:

- portfolio missions,
- submission flow,
- readiness summaries,
- interview prep.

Urutan prioritas:

- Phase 7.

## Workstream F — Platform and Architecture

Mencakup:

- project structure transition,
- service boundaries,
- environment strategy,
- monitoring,
- analytics ingestion,
- billing setup,
- later realtime infra.

Urutan prioritas:

- foundation support from Phase 0 onward,
- larger role in Phase 8 and 9.

## 7. Dependency Map / Peta Dependency

### Dependency chain 1 — Career to Roadmap

```text
Auth
-> User profile
-> Assessment
-> Career match
-> Target role
-> Roadmap generation
```

Tanpa career identity layer, roadmap tidak punya basis yang kuat.

### Dependency chain 2 — Roadmap to Quest

```text
Roadmap
-> Phase breakdown
-> Skill gaps
-> Quest generation
-> Node structure
-> Lesson + quiz
```

Tanpa roadmap phase yang stabil, quest forge akan menjadi random.

### Dependency chain 3 — Quest to Reward

```text
Lesson completion
-> Quiz completion
-> Quest progress update
-> Reward event grant
-> Gamification summary
```

Tanpa event ledger dan idempotency, sistem reward akan cepat rusak.

### Dependency chain 4 — Progress to Retention

```text
Active quest
-> Dashboard clarity
-> Daily mission relevance
-> Streak continuity
-> Return behavior
```

Retention tidak boleh dibangun sebelum core quest loop benar-benar hidup.

### Dependency chain 5 — Progress to Readiness

```text
Quest completion
-> Portfolio mission
-> Submission
-> Readiness summary
-> Interview preparation
```

Outcome layer harus datang setelah user benar-benar punya execution data.

## 8. Technical Build Priorities / Prioritas Teknis

## Priority 1 — Strong Data Model

Yang harus kuat sejak awal:

- user identity,
- career path state,
- roadmap phase structure,
- quest and node structure,
- reward ledger.

Kalau model data lemah, AI output akan sulit dipakai konsisten.

## Priority 2 — Explicit AI Contracts

Semua AI generation yang memengaruhi state produk harus punya:

- prompt contract,
- strict response schema,
- parser,
- validation,
- fallback or retry logic.

Jangan langsung save output AI mentah ke sistem utama.

## Priority 3 — Centralized Reward Logic

Reward logic tidak boleh tersebar di banyak route/handler.
Harus ada satu reward service atau reward orchestration layer yang mengatur:

- event type,
- source type,
- idempotency,
- XP/coins delta,
- side effects ke profile.

## Priority 4 — Dashboard Aggregation

Dashboard final akan menjadi pusat return loop. Maka butuh satu aggregation layer yang bisa menyatukan:

- active role,
- active roadmap phase,
- active quest,
- next node,
- mission state,
- streak state,
- progress snapshot.

## Priority 5 — Observability for AI-heavy Flows

Harus ada logging/monitoring untuk:

- generation failures,
- parsing failures,
- invalid schema output,
- empty roadmap/quest output,
- reward grant anomalies,
- mission generation anomalies.

## 9. QA and Verification Plan / Rencana QA dan Verifikasi

## Gate 1 — Identity Gate

Verifikasi:

- user bisa register/login,
- onboarding tersimpan,
- assessment result valid,
- target role tersimpan benar.

## Gate 2 — Roadmap Gate

Verifikasi:

- roadmap generated format stabil,
- phase ordering benar,
- next step masuk akal.

## Gate 3 — Quest Gate

Verifikasi:

- quest relevan ke roadmap phase,
- lesson order benar,
- quiz dapat dijalankan,
- progress berubah sesuai aksi user.

## Gate 4 — Reward Gate

Verifikasi:

- reward tidak dobel,
- XP/coins update benar,
- level/rank update benar,
- daily mission claim aman.

## Gate 5 — Coach Gate

Verifikasi:

- coach tahu context user,
- coach tidak menjawab terlalu generic,
- hint relevan ke lesson aktif.

## Gate 6 — Retention Gate

Verifikasi:

- dashboard jelas,
- active quest tampil benar,
- daily mission relevan,
- user tahu aksi berikutnya.

## Gate 7 — Outcome Gate

Verifikasi:

- portfolio mission bisa dikerjakan,
- submission tersimpan,
- readiness summary terhubung ke progress nyata.

## 10. Risks and Mitigation / Risiko dan Mitigasi

## Risk 1 — Product becomes generic AI course app

### Cause

Quest generation terlalu bebas dan tidak dikunci ke target role/roadmap phase.

### Mitigation

- force roadmap-linked quest generation,
- validate skill relevance,
- batasi scope generation per phase.

## Risk 2 — AI output unstable

### Cause

Schema generation longgar atau parsing lemah.

### Mitigation

- strict schema,
- parser and validator layer,
- fallback logic,
- manual-safe defaults for failed generation.

## Risk 3 — Gamification misaligned with career outcome

### Cause

Reward terlalu fokus ke activity farming.

### Mitigation

- reward besar hanya untuk meaningful progression,
- daily mission harus roadmap-aware,
- leaderboard bukan pusat sistem.

## Risk 4 — Architecture collapses under AI complexity

### Cause

AI orchestration dicampur ke CRUD API biasa.

### Mitigation

- separate AI orchestrator responsibility,
- version prompts and schemas,
- isolate provider logic.

## Risk 5 — Team builds too many features too early

### Cause

Fokus pindah ke premium, voice, social, atau analytics sebelum core loop sehat.

### Mitigation

- enforce phase gates,
- require exit criteria per phase,
- keep V1 scope narrow.

## 11. Suggested Team Rhythm / Ritme Kerja yang Disarankan

Jika dikerjakan solo atau tim kecil, ritme terbaik:

### Cycle format

- pilih satu loop kecil,
- build end-to-end,
- verify with real state,
- refine contract,
- baru lanjut ke loop berikutnya.

### Suggested weekly pattern

- early week: build domain slice,
- mid week: integrate AI/data/reward flow,
- late week: verify edge cases and UX clarity,
- end week: freeze findings and update docs.

### Rule

Jangan buka phase baru sebelum phase aktif punya:

- working state,
- testable output,
- clear next dependency.

## 12. Definition of V1 Done / Definisi V1 Selesai

V1 dianggap selesai jika user bisa:

- masuk,
- onboarding,
- menjalankan assessment,
- memilih target role,
- menerima roadmap,
- menjalankan minimal satu skill quest,
- menyelesaikan lesson + quiz,
- menerima reward yang valid,
- melihat next step di dashboard,
- kembali hari berikutnya untuk daily mission,
- menggunakan coach untuk bantuan kontekstual.

Jika semua ini jalan, maka H-Mate 2.0 sudah membuktikan **career-to-quest-to-progress loop**.

## 13. Post-V1 Expansion / Ekspansi Setelah V1

Setelah V1 sehat, ekspansi paling masuk akal:

- portfolio and readiness deepening,
- advanced gamification,
- richer analytics,
- premium tracks,
- realtime voice coach,
- interview simulation,
- role-based cohorts or community layers.

Tetapi semua ini hanya masuk akal jika loop inti sudah sehat.

## 14. Summary / Ringkasan

Development plan H-Mate 2.0 harus menjaga satu hal utama: **produk ini bukan sekadar generator konten AI, tetapi sistem eksekusi karier yang memakai AI untuk mempercepat arah, latihan, dan bukti hasil**.

Karena itu urutan build yang benar adalah:

- bangun identity layer,
- bangun roadmap layer,
- bangun quest execution loop,
- bangun reward and retention loop,
- bangun coach assistance,
- bangun proof-of-work layer,
- baru scale monetization dan advanced AI.

Kalau urutan ini dijaga, H-Mate 2.0 bisa tumbuh menjadi produk yang jelas, modular, dan benar-benar berguna untuk perjalanan karier user.
