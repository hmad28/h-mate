# H-Mate 2.0 Project Structure / Struktur Proyek

## 1. Structure Goal / Tujuan Struktur

Struktur proyek H-Mate 2.0 harus memudahkan hal berikut:

- memisahkan layer product dengan jelas,
- menjaga codebase tetap modular,
- memisahkan AI orchestration dari business logic,
- mendukung iterasi cepat untuk mobile/web/backend services.

Karena konsep target H-Mate 2.0 lebih besar dari codebase saat ini, struktur di dokumen ini adalah **blueprint target architecture**.

## 2. High-Level Architecture

```text
H-Mate/
|-- apps/
|   |-- web/                  # Marketing site + web dashboard (optional)
|   |-- mobile/               # Main React Native / Expo app
|   `-- admin/                # Internal admin / analytics panel (later)
|
|-- services/
|   |-- api/                  # Core backend API
|   |-- ai-orchestrator/      # AI pipelines for roadmap, quests, summaries, coach context
|   `-- realtime-coach/       # Voice / realtime coach service (later)
|
|-- packages/
|   |-- ui/                   # Shared UI tokens/components
|   |-- config/               # Shared config/env helpers
|   |-- types/                # Shared TypeScript types
|   |-- prompts/              # AI prompt templates
|   `-- utils/                # Shared utility functions
|
|-- docs/                     # Product and technical documentation
|-- scripts/                  # Setup, migrations, seeders, dev scripts
|-- infrastructure/           # Deployment, docker, env templates, IaC (later)
`-- README.md
```

## 3. Recommended App Layering

## 3.1 Mobile App (`apps/mobile`)

Karena H-Mate 2.0 sangat journey-driven, mobile app sebaiknya menjadi client utama.

### Suggested mobile structure

```text
apps/mobile/
|-- app/ or src/
|   |-- screens/
|   |   |-- auth/
|   |   |-- onboarding/
|   |   |-- assessment/
|   |   |-- roadmap/
|   |   |-- quests/
|   |   |-- lessons/
|   |   |-- coach/
|   |   |-- stats/
|   |   `-- profile/
|   |
|   |-- components/
|   |   |-- common/
|   |   |-- dashboard/
|   |   |-- quest-map/
|   |   |-- lesson/
|   |   `-- coach/
|   |
|   |-- features/
|   |   |-- auth/
|   |   |-- career-profile/
|   |   |-- roadmap/
|   |   |-- quests/
|   |   |-- quiz/
|   |   |-- gamification/
|   |   `-- coach/
|   |
|   |-- store/
|   |-- hooks/
|   |-- lib/
|   |-- services/
|   |-- constants/
|   `-- types/
|-- assets/
|-- app.json
|-- package.json
`-- tsconfig.json
```

### Reasoning

- `screens/` fokus ke route-level UI.
- `features/` fokus ke domain logic.
- `services/` fokus ke API access.
- `store/` fokus ke client state dan persistence.

## 3.2 API Service (`services/api`)

Backend utama bertanggung jawab untuk:

- auth/session bridge,
- user profile CRUD,
- assessment results,
- roadmap persistence,
- quest persistence,
- quiz validation,
- reward claims,
- daily mission engine,
- leaderboard and stats.

### Suggested backend structure

```text
services/api/
|-- src/
|   |-- modules/
|   |   |-- auth/
|   |   |-- users/
|   |   |-- career-profile/
|   |   |-- assessments/
|   |   |-- roadmaps/
|   |   |-- quests/
|   |   |-- lessons/
|   |   |-- quizzes/
|   |   |-- gamification/
|   |   |-- coach/
|   |   `-- analytics/
|   |
|   |-- middleware/
|   |-- db/
|   |-- lib/
|   |-- validators/
|   |-- routes/
|   `-- index.ts or server.ts
|-- package.json
`-- tsconfig.json
```

## 3.3 AI Orchestrator (`services/ai-orchestrator`)

Service ini khusus untuk AI-heavy generation dan reasoning.

Fungsi utama:

- career summary generation,
- career match enrichment,
- roadmap generation,
- skill quest generation,
- lesson generation,
- quiz generation,
- coach context building,
- portfolio mission generation.

### Suggested structure

```text
services/ai-orchestrator/
|-- src/
|   |-- pipelines/
|   |   |-- career-match/
|   |   |-- roadmap/
|   |   |-- skill-quest/
|   |   |-- lessons/
|   |   |-- quiz/
|   |   |-- coach/
|   |   `-- portfolio/
|   |
|   |-- providers/
|   |-- prompts/
|   |-- schemas/
|   |-- parsers/
|   |-- validators/
|   `-- index.ts
|-- package.json
`-- tsconfig.json
```

### Why separated?

AI orchestration sebaiknya tidak bercampur dengan CRUD API biasa karena:

- logic lebih berat,
- retry/parsing lebih kompleks,
- observability needs berbeda,
- lebih mudah diganti provider/model nanti.

## 3.4 Realtime Coach (`services/realtime-coach`)

Ini optional untuk later phase.

Fungsi:

- voice session,
- realtime conversation,
- transcript,
- interview simulation,
- speaking practice.

## 4. Shared Packages

## 4.1 `packages/types`

Menampung type lintas service:

- user profile types,
- roadmap types,
- quest types,
- lesson types,
- quiz types,
- gamification event types,
- coach session types.

## 4.2 `packages/prompts`

Semua prompt AI dipisah dari code logic.

Contoh folder:

```text
packages/prompts/
|-- career-match/
|-- roadmap/
|-- skill-quest/
|-- lesson/
|-- quiz/
|-- coach/
`-- portfolio/
```

Tujuan:

- mudah versioning,
- mudah testing,
- mudah tuning per use case.

## 4.3 `packages/ui`

Jika mobile + web butuh bahasa visual konsisten, package ini bisa menampung:

- color tokens,
- badge styles,
- rank visuals,
- icon mapping,
- card primitives.

## 5. Domain-Oriented Feature Map

Fitur besar sebaiknya dikelompokkan berdasarkan domain, bukan jenis file saja.

Domain utama:

- Auth
- Career Profile
- Assessment
- Roadmap
- Skill Quests
- Lessons
- Quizzes
- Gamification
- Coach
- Portfolio Missions
- Analytics
- Subscription / Premium

## 6. Documentation Structure

Direkomendasikan ada folder `docs/` untuk semua blueprint.

```text
docs/
|-- product/
|   |-- master-plan.md
|   |-- user-flow.md
|   `-- feature-scope.md
|
|-- technical/
|   |-- project-structure.md
|   |-- api-structure.md
|   |-- database-schema.md
|   `-- ai-architecture.md
|
`-- delivery/
    |-- implementation-roadmap.md
    `-- milestones.md
```

## 7. Environments and Configuration

Konfigurasi environment sebaiknya dipisah jelas:

- mobile app env,
- backend env,
- AI service env,
- analytics env,
- billing env,
- storage env.

Contoh categories:

- Authentication
- Database
- AI providers
- Realtime/voice
- File storage
- Notifications
- Billing
- Analytics

## 8. Recommended Engineering Rules

- Keep CRUD API separate from AI orchestration.
- Keep prompts versioned.
- Keep schema validation explicit.
- Keep reward logic centralized.
- Keep coach context builder reusable.
- Keep all user progress state domain-driven.

## 9. Migration Path from Current H-Mate

Karena H-Mate saat ini masih berbasis frontend Next.js + backend Express monolith, migrasi logis bisa begini:

### Phase 1

- tetap pakai repo tunggal,
- pisahkan docs,
- pisahkan domain modules,
- rapikan API.

### Phase 2

- ekstrak AI pipelines ke service terpisah,
- mulai siapkan mobile-first client.

### Phase 3

- ubah jadi monorepo apps + services + packages.

## 10. Summary

Struktur proyek target H-Mate 2.0 harus mencerminkan identitas produk:

- career-first,
- AI-assisted,
- gamified,
- modular,
- scalable.

Jangan biarkan semua logic bercampur dalam satu app/server monolith jika product scope makin besar.
