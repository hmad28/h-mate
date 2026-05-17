# H-Mate 2.0 User Flow / Alur Pengguna

## 1. Flow Philosophy / Filosofi Alur

### Bahasa Indonesia

Alur H-Mate 2.0 dibuat untuk career-first execution:

- mulai dari pemahaman diri,
- lanjut ke keputusan target karier,
- lanjut ke eksekusi belajar harian,
- dan berakhir pada readiness karier nyata.

### English

The flow is designed to move users from discovery to execution, then from execution to measurable career readiness.

## 2. End-to-End Journey (High Level)

```text
Landing
 -> Auth
 -> Career Onboarding
 -> Assessment
 -> Career Match Result
 -> Target Role Confirmation
 -> Roadmap Generation
 -> Skill Quest Generation
 -> Dashboard (Camp)
 -> Learn (Quest Map)
 -> Lesson + Quiz Loop
 -> AI Coach Support
 -> Daily Missions + Rewards
 -> Phase Completion
 -> Portfolio Mission
 -> Career Readiness
```

## 3. Detailed User Flow by Stage

## 3.1 Stage A: Entry and Activation

### A1. Landing

Tujuan:

- menegaskan value career-first,
- menampilkan gambaran roadmap + quest + AI coach,
- mendorong user memulai journey.

Primary CTA:

- “Start Your Career Journey / Mulai Perjalanan Karirmu”

### A2. Auth

Pilihan:

- email/password,
- social login.

Syarat selesai stage:

- user memiliki account aktif,
- user masuk onboarding.

## 3.2 Stage B: Career Identity

### B1. Career Onboarding

Input utama:

- minat,
- preferensi kerja,
- kebiasaan belajar,
- target awal (optional),
- confidence level (sudah punya arah / masih bingung).

Output:

- initial career profile.

### B2. Assessment

User mengerjakan tes minat/gaya kerja.

Output:

- career matches,
- personality/work style,
- reason per recommendation.

### B3. Career Match Result

User melihat:

- role utama yang cocok,
- role alternatif,
- alasan kecocokan,
- expected growth path.

Action:

- pilih target role utama,
- pilih optional backup role.

## 3.3 Stage C: Career Planning

### C1. Target Role Confirmation

Layar konfirmasi role target.

Komponen:

- role summary,
- key skills,
- difficulty overview,
- perkiraan durasi journey.

Action:

- confirm target role.

### C2. Roadmap Generation

AI membangun roadmap role-based.

Output roadmap:

- 3–5 phase,
- milestone per phase,
- skill gaps,
- estimasi waktu.

Status user berubah ke:

- `active_career_path`.

## 3.4 Stage D: Skill Execution

### D1. Skill Quest Forge

System membaca skill gap dari phase aktif lalu generate:

- skill quests,
- chapter/subtopic,
- quiz,
- challenge,
- reward mapping.

Catatan penting:

- user tidak diminta memilih topik random,
- quest harus selalu relevan ke roadmap.

### D2. Dashboard / Camp

Dashboard menunjukkan:

- target role,
- current phase,
- active quests,
- daily mission,
- XP/coins/level/rank,
- quick action ke AI coach.

Tujuan:

- user tahu “today action”.

### D3. Learn Quest Map

UI model:

- node map gaya duolingo,
- locked/unlocked nodes,
- completion marks.

Action loop:

- buka node,
- baca lesson,
- selesaikan quiz,
- klaim reward,
- lanjut node berikut.

### D4. Lesson + Quiz Loop

Per node:

- micro lesson,
- role relevance note (“kenapa ini penting untuk role target”),
- short quiz,
- immediate feedback.

Reward rules:

- first completion dapat reward penuh,
- retry tetap boleh untuk belajar,
- no exploit reward duplication.

## 3.5 Stage E: Coaching and Retention

### E1. AI Coach Session

User bisa akses coach kapan saja untuk:

- menjelaskan materi,
- membantu saat quiz gagal,
- memberi next steps,
- memberi motivasi berbasis progress nyata.

Coach context wajib membaca:

- target role,
- phase aktif,
- quest aktif,
- recent mistakes/progress.

### E2. Daily Mission Loop

Setiap hari sistem memberi mission kecil, misalnya:

- 1 lesson completion,
- 1 quiz completion,
- 1 AI coach check-in,
- 1 progress action.

Tujuan:

- menjaga streak,
- menjaga momentum.

## 3.6 Stage F: Career Proof and Readiness

### F1. Phase Completion

Setelah beberapa quest selesai, user menyelesaikan phase roadmap.

System memberi:

- phase completion reward,
- progression ke phase berikut,
- optional badge/trophy.

### F2. Portfolio Mission

User menerima mini-project sebagai bukti skill.

Contoh:

- output sederhana,
- studi kasus mini,
- role-specific artifact.

### F3. Career Readiness

Di stage ini, sistem bantu:

- readiness checklist,
- interview practice,
- role confidence summary.

## 4. Core Product Loop

Loop inti yang harus selalu hidup:

```text
Career Goal
 -> Roadmap
 -> Skill Quest
 -> Daily Action
 -> Reward + Feedback
 -> Progress Confidence
 -> Next Career Step
```

Jika loop ini sehat, retention dan outcomes akan mengikuti.

## 5. Flow States and Status Model

Status utama user dalam journey:

- `new_user`
- `onboarding_in_progress`
- `career_assessment_completed`
- `target_role_selected`
- `roadmap_generated`
- `quests_active`
- `phase_in_progress`
- `phase_completed`
- `career_readiness_in_progress`

## 6. Failure and Recovery Paths

Contoh kasus:

- User skip assessment → arahkan ke lightweight assessment.
- User drop di lesson awal → coach trigger + easier quest mode.
- User streak hilang → recovery mission + soft re-entry.
- User bingung target role → offer role re-selection tanpa reset total progress.

## 7. UX Rules

- Satu layar satu keputusan utama.
- Semua lesson harus menjawab relevansi ke role target.
- Dashboard harus menampilkan aksi hari ini, bukan data mentah.
- Reward harus cepat terasa, tapi tetap adil.
- User selalu tahu “next step”.

## 8. Handoff to Other Docs

Detail teknis flow ini ada di dokumen lain:

- API contract: `H_MATE_2_API_STRUCTURE.md`
- Data model: `H_MATE_2_DATABASE_SCHEMA.md`
- Reward logic: `H_MATE_2_GAMIFICATION_SYSTEM.md`
- Delivery stages: `H_MATE_2_IMPLEMENTATION_ROADMAP.md`
