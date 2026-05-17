# H-Mate 2.0 API Structure / Struktur API

## 1. API Philosophy / Filosofi API

API H-Mate 2.0 dibangun dengan prinsip career-first:

- endpoint mengikuti journey user,
- endpoint dipisah berdasarkan domain,
- semua write operation tervalidasi,
- AI generation dipisah jelas dari core CRUD,
- reward logic tidak tersebar acak.

## 2. High-Level API Domains

Domain utama API:

- Auth
- User Profile
- Career Identity
- Assessment
- Roadmap
- Skill Quests
- Lessons & Quizzes
- Gamification
- AI Coach
- Portfolio & Readiness
- Analytics
- Subscription / Premium

## 3. Base API Grouping

```text
/api/v1
  /auth
  /users
  /career
  /assessments
  /roadmaps
  /quests
  /lessons
  /quizzes
  /gamification
  /coach
  /portfolio
  /readiness
  /analytics
  /billing
```

## 4. Endpoint Blueprint by Domain

## 4.1 Auth Domain

### Core endpoints

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/verify-email`

### Purpose

- user registration,
- session management,
- identity retrieval.

## 4.2 User Profile Domain

### Core endpoints

- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`
- `GET /api/v1/users/me/stats`
- `GET /api/v1/users/me/activity`

### Purpose

- profile display,
- personal summary,
- progress and activity retrieval.

## 4.3 Career Identity Domain

### Core endpoints

- `GET /api/v1/career/onboarding`
- `POST /api/v1/career/onboarding`
- `GET /api/v1/career/matches`
- `POST /api/v1/career/target-role`
- `GET /api/v1/career/summary`

### Purpose

- onboarding state,
- match results,
- target role selection.

## 4.4 Assessment Domain

### Core endpoints

- `POST /api/v1/assessments/questions/generate`
- `POST /api/v1/assessments/submit`
- `GET /api/v1/assessments/latest`
- `GET /api/v1/assessments/history`

### Purpose

- assessment generation,
- answer submission,
- result retrieval.

## 4.5 Roadmap Domain

### Core endpoints

- `POST /api/v1/roadmaps/generate`
- `POST /api/v1/roadmaps`
- `GET /api/v1/roadmaps`
- `GET /api/v1/roadmaps/:roadmapId`
- `PATCH /api/v1/roadmaps/:roadmapId`
- `POST /api/v1/roadmaps/:roadmapId/progress`
- `GET /api/v1/roadmaps/:roadmapId/next-steps`

### Purpose

- roadmap lifecycle,
- roadmap progress,
- next-step guidance.

## 4.6 Skill Quest Domain

### Core endpoints

- `POST /api/v1/quests/forge`
- `GET /api/v1/quests`
- `GET /api/v1/quests/:questId`
- `POST /api/v1/quests/:questId/start`
- `POST /api/v1/quests/:questId/complete`
- `GET /api/v1/quests/active`

### Purpose

- create skill quests from roadmap skill gaps,
- manage quest states.

## 4.7 Lessons Domain

### Core endpoints

- `GET /api/v1/lessons/:lessonId`
- `POST /api/v1/lessons/:lessonId/start`
- `POST /api/v1/lessons/:lessonId/complete`
- `GET /api/v1/lessons/:lessonId/context`

### Purpose

- lesson content delivery,
- lesson progression tracking.

## 4.8 Quizzes Domain

### Core endpoints

- `GET /api/v1/quizzes/:quizId`
- `POST /api/v1/quizzes/:quizId/submit`
- `GET /api/v1/quizzes/:quizId/result`

### Purpose

- quiz delivery,
- answer evaluation,
- reward-safe completion result.

## 4.9 Gamification Domain

### Core endpoints

- `GET /api/v1/gamification/summary`
- `GET /api/v1/gamification/leaderboard`
- `POST /api/v1/gamification/daily-missions/claim`
- `POST /api/v1/gamification/streak/check-in`
- `GET /api/v1/gamification/trophies`

### Purpose

- XP/coins/level/rank summary,
- daily mission,
- streak,
- reward/trophy tracking.

## 4.10 AI Coach Domain

### Core endpoints

- `POST /api/v1/coach/chat`
- `GET /api/v1/coach/history`
- `POST /api/v1/coach/reflection`
- `POST /api/v1/coach/hint`

Later (voice):

- `POST /api/v1/coach/realtime/session-token`
- `POST /api/v1/coach/realtime/session-end`

### Purpose

- context-aware guidance,
- reflection and learning support.

## 4.11 Portfolio and Readiness Domain

### Core endpoints

- `GET /api/v1/portfolio/missions`
- `POST /api/v1/portfolio/missions/:missionId/submit`
- `GET /api/v1/readiness/summary`
- `POST /api/v1/readiness/interview-practice`

### Purpose

- skill proof generation,
- career readiness insights.

## 4.12 Analytics Domain

### Core endpoints

- `POST /api/v1/analytics/events`
- `GET /api/v1/analytics/funnel` (admin)
- `GET /api/v1/analytics/retention` (admin)

### Purpose

- event ingestion,
- product usage monitoring.

## 4.13 Billing Domain

### Core endpoints

- `GET /api/v1/billing/entitlements`
- `POST /api/v1/billing/webhook`
- `POST /api/v1/billing/checkout-session`

### Purpose

- premium gating,
- subscription lifecycle.

## 5. Core API Contracts (Examples)

## 5.1 Example: Set Target Role

### Request

`POST /api/v1/career/target-role`

```json
{
  "primaryRole": "UI/UX Designer",
  "secondaryRole": "Product Designer"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "careerPathId": "cp_123",
    "primaryRole": "UI/UX Designer",
    "status": "target_role_selected"
  }
}
```

## 5.2 Example: Forge Skill Quests

### Request

`POST /api/v1/quests/forge`

```json
{
  "roadmapId": "rdm_001",
  "phaseId": "phase_foundation"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "generatedQuestCount": 3,
    "quests": [
      {
        "id": "qst_01",
        "title": "Design Thinking Basics",
        "difficulty": "basic"
      }
    ]
  }
}
```

## 5.3 Example: Submit Quiz

### Request

`POST /api/v1/quizzes/:quizId/submit`

```json
{
  "answers": [
    {
      "questionId": "q1",
      "selectedOption": "B"
    }
  ]
}
```

### Response

```json
{
  "success": true,
  "data": {
    "score": 80,
    "passed": true,
    "reward": {
      "xp": 1,
      "coins": 5,
      "granted": true,
      "reason": "first_completion"
    }
  }
}
```

## 6. Validation Rules

- Semua protected endpoints wajib auth context.
- Semua write endpoints wajib schema validation.
- UUID/ID format wajib divalidasi.
- Numeric range (xp, percentage, rating) wajib dibatasi.
- Reward claim wajib idempotent-safe.

## 7. AI Endpoint Strategy

AI endpoints dibagi dua jenis:

### Transactional AI

Endpoint yang langsung memengaruhi state produk:

- roadmap generation,
- quest generation,
- quiz generation.

Wajib:

- strict output schema,
- parsing fallback,
- validation sebelum save.

### Conversational AI

Endpoint untuk coach/chat:

- coach chat,
- hint,
- reflection.

Wajib:

- context loading,
- moderation/filtering,
- safe prompt policies.

## 8. Error Response Standard

Format error disarankan:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "progressPercentage must be between 0 and 100",
    "details": {}
  }
}
```

## 9. Idempotency and Reward Safety

Endpoint terkait progress/reward harus anti-duplicate.

Contoh:

- lesson complete,
- quiz submit,
- daily mission claim,
- quest completion.

Gunakan:

- completion records,
- unique constraints,
- idempotency keys jika perlu.

## 10. Versioning and Evolution

- Gunakan prefix `/api/v1`.
- Breaking changes masuk `/api/v2`.
- Tambahan field non-breaking tetap di v1.

## 11. Security and Access

- Session/JWT validated server-side.
- Role checks untuk admin analytics.
- Rate limit untuk AI-heavy endpoints.
- Payload size limit untuk chat/AI requests.
- Secrets hanya di environment variables.

## 12. Summary

API H-Mate 2.0 harus mencerminkan journey karier user dari discovery sampai readiness. Struktur domain-driven akan membuat integrasi mobile, AI services, dan gamification tetap konsisten dan scalable.
