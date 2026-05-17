# H-Mate 2.0 Gamification System / Sistem Gamifikasi

## 1. Gamification Purpose / Tujuan Gamifikasi

Gamification di H-Mate 2.0 bukan dekorasi. Fungsinya adalah:

- menjaga disiplin belajar user,
- memperjelas progress menuju role target,
- memberi feedback cepat atas aksi harian,
- meningkatkan retention tanpa mengorbankan relevansi karier.

Prinsip inti:

- reward harus terkait aksi yang mendorong outcome karier.

## 2. Core Gamification Model

Gamification memiliki tiga lapis progress:

- **Macro progress**: roadmap phase completion.
- **Core progress**: skill quest & node completion.
- **Daily progress**: mission/streak harian.

Model ini menjaga balance antara long-term growth dan short-term motivation.

## 3. Player Profile

Setiap user memiliki profile gamification:

- XP
- coins
- level
- rank
- streak
- trophies
- leaderboard position

## 4. Reward Objects

Reward object minimal:

- `xp_delta`
- `coins_delta`
- `event_type`
- `source_type`
- `source_id`
- `granted_at`

Semua reward harus tercatat sebagai event ledger agar bisa diaudit.

## 5. Event Types (Recommended)

Contoh event penting:

- `onboarding_completed`
- `assessment_completed`
- `target_role_selected`
- `roadmap_generated`
- `quest_started`
- `lesson_completed`
- `quiz_passed`
- `quest_completed`
- `phase_completed`
- `daily_mission_completed`
- `streak_check_in`
- `portfolio_mission_submitted`

## 6. Base Reward Suggestions

Angka di bawah ini sebagai baseline awal (bisa tuning):

- onboarding complete: `+80 XP, +20 coins`
- assessment complete: `+120 XP, +40 coins`
- lesson completion: `+5 XP, +5 coins`
- quiz correct pass: `+1 XP, +5 coins`
- quest completion: `+50 XP, +30 coins`
- phase completion: `+150 XP, +100 coins`
- daily mission completion: `+50 XP, +20 coins`
- portfolio mission submit: `+100 XP, +60 coins`

## 7. XP to Level Formula

Formula default:

```text
XP_PER_LEVEL = 500
level = floor(total_xp / XP_PER_LEVEL) + 1
```

Kelebihan:

- sederhana,
- mudah dijelaskan ke user,
- mudah dimonitor.

## 8. Rank Threshold Example

- Bronze: `0+ XP`
- Silver: `600+ XP`
- Gold: `1500+ XP`
- Platinum: `3000+ XP`
- Diamond: `5000+ XP`

Rank adalah indikator social progression, bukan syarat konten.

## 9. Daily Mission Design

Daily mission harus:

- kecil,
- jelas,
- relevan ke roadmap aktif,
- bisa diselesaikan dalam waktu singkat.

Contoh mission:

- complete 1 lesson node,
- pass 1 quiz,
- do 1 AI coach check-in,
- continue active quest.

Jangan generate mission random yang tidak terkait role journey.

## 10. Streak System

Streak membantu konsistensi.

Aturan dasar:

- streak naik jika user menyelesaikan minimal satu aksi produktif harian,
- streak reset jika hari aktif terlewat,
- optional streak freeze sebagai premium feature.

Aksi yang dihitung streak:

- lesson completion,
- quiz completion,
- mission completion,
- coach reflection (opsional).

## 11. Trophy System

Trophy berfungsi sebagai milestone simbolik.

Contoh unlock conditions:

- first quest complete,
- 7-day streak,
- phase 1 complete,
- 100 quiz correct answers,
- first portfolio mission submitted.

Trophy jangan terlalu banyak di awal; fokus milestone yang bermakna.

## 12. Leaderboard Strategy

Leaderboard bisa memicu kompetisi sehat.

Mode awal:

- weekly leaderboard by XP.

Mode lanjutan:

- daily,
- all-time,
- role-based cohort leaderboard.

Penting:

- leaderboard tidak boleh jadi satu-satunya motivator,
- progress personal tetap prioritas.

## 13. Reward Safety Rules

Agar tidak terjadi exploit:

- reward utama hanya untuk first completion event,
- retry quiz boleh, tapi reward bisa nol atau kecil,
- idempotency checks wajib,
- semua grant tercatat di reward ledger.

## 14. UX Feedback Requirements

Setiap reward harus punya feedback cepat:

- toast ringan,
- animasi XP/coins,
- progress bar update,
- rank-up moment jika naik level/rank.

User harus langsung melihat hubungan antara aksi dan progres.

## 15. Premium-Aware Gamification (Optional)

Jika pakai paywall:

- premium bisa unlock advanced quests,
- premium bisa unlock bonus mission track,
- premium bisa unlock streak freeze,
- jangan lock basic progress loop untuk free user.

## 16. Anti-Pattern to Avoid

Hindari:

- reward besar untuk aksi minim effort,
- quest random tidak relevan role,
- terlalu banyak currency tanpa fungsi,
- leaderboard tanpa guardrail,
- gamification yang mengganggu fokus karier.

## 17. Metrics for Gamification Health

Pantau metrik:

- daily mission completion rate,
- lesson completion rate,
- quiz pass rate,
- streak retention (D1/D7),
- phase completion rate,
- coach interaction frequency,
- return rate after reward events.

Jika reward tinggi tapi phase completion rendah, artinya gamification tidak aligned ke outcome.

## 18. Suggested Implementation Order

1. XP/coins/level/rank profile
2. lesson + quiz reward events
3. daily missions
4. streak
5. quest completion rewards
6. phase completion rewards
7. trophies
8. leaderboard

## 19. Summary

Gamification H-Mate 2.0 harus mempercepat perjalanan karier user, bukan memindahkan fokus user dari karier ke farming points. Reward system wajib terhubung langsung ke roadmap dan skill execution loop.
