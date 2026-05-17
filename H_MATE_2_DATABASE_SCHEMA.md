# H-Mate 2.0 Database Schema / Skema Database

## 1. Schema Philosophy / Filosofi Skema

Database H-Mate 2.0 harus mendukung empat hal besar:

- identity and authentication,
- career decision tracking,
- learning quest execution,
- gamification and readiness progression.

Skema harus cukup fleksibel untuk AI-generated structures, tetapi tetap menjaga integritas relasi inti.

## 2. Main Entity Groups

Entity dibagi ke beberapa grup besar:

- User and Identity
- Career Discovery
- Roadmap and Planning
- Skill Quest Learning
- Quiz and Assessment
- Gamification
- Coach and Reflection
- Portfolio and Readiness
- Analytics and Billing

## 3. Core Tables Overview

## 3.1 User and Identity

### `users`

Purpose:

- akun utama user.

Suggested columns:

- `id`
- `email`
- `username`
- `password_hash` or auth provider reference
- `auth_provider`
- `avatar_url`
- `email_verified_at`
- `is_admin`
- `created_at`
- `updated_at`

### `user_profiles`

Purpose:

- profil personal dan preferensi karier user.

Suggested columns:

- `id`
- `user_id`
- `display_name`
- `education_stage`
- `current_status`
- `interests_json`
- `skills_json`
- `work_preferences_json`
- `learning_preferences_json`
- `created_at`
- `updated_at`

## 3.2 Career Discovery

### `career_assessments`

Purpose:

- metadata per attempt assessment.

Columns:

- `id`
- `user_id`
- `assessment_type`
- `status`
- `started_at`
- `completed_at`
- `created_at`

### `career_assessment_questions`

Purpose:

- snapshot question set per assessment.

Columns:

- `id`
- `assessment_id`
- `question_order`
- `question_text`
- `options_json`

### `career_assessment_answers`

Purpose:

- jawaban user.

Columns:

- `id`
- `assessment_id`
- `question_id`
- `selected_option`
- `selected_option_label`
- `created_at`

### `career_match_results`

Purpose:

- hasil rekomendasi karier dari assessment.

Columns:

- `id`
- `user_id`
- `assessment_id`
- `role_title`
- `match_score`
- `reason_text`
- `rank_order`
- `created_at`

### `career_profiles`

Purpose:

- AI summary gabungan tentang user career identity.

Columns:

- `id`
- `user_id`
- `personality_type`
- `traits_json`
- `strengths_json`
- `growth_areas_json`
- `summary_json`
- `confidence_score`
- `generated_at`

## 3.3 Roadmap and Planning

### `career_paths`

Purpose:

- target role yang dipilih user.

Columns:

- `id`
- `user_id`
- `primary_role`
- `secondary_role`
- `status`
- `selected_at`
- `created_at`
- `updated_at`

### `roadmaps`

Purpose:

- roadmap utama yang digenerate.

Columns:

- `id`
- `user_id`
- `career_path_id`
- `title`
- `target_role`
- `overview`
- `estimated_time`
- `roadmap_json`
- `active_phase_index`
- `status`
- `created_at`
- `updated_at`

### `roadmap_phases`

Purpose:

- phase terstruktur agar bisa diquery tanpa parse full JSON terus.

Columns:

- `id`
- `roadmap_id`
- `phase_order`
- `title`
- `description`
- `estimated_duration`
- `status`
- `created_at`

### `roadmap_phase_skills`

Purpose:

- skill gap per phase.

Columns:

- `id`
- `phase_id`
- `skill_name`
- `skill_type`
- `priority`
- `created_at`

### `roadmap_progress`

Purpose:

- progress phase-level user.

Columns:

- `id`
- `roadmap_id`
- `user_id`
- `completed_phase_ids_json`
- `progress_percentage`
- `last_updated_at`

## 3.4 Skill Quest Learning

### `skill_quests`

Purpose:

- course/quest hasil AI berdasarkan skill gap.

Columns:

- `id`
- `user_id`
- `roadmap_id`
- `phase_id`
- `skill_name`
- `title`
- `description`
- `difficulty`
- `banner_url`
- `quest_status`
- `reward_xp`
- `reward_coins`
- `created_at`
- `updated_at`

### `quest_nodes`

Purpose:

- chapter/subtopic nodes untuk quest map.

Columns:

- `id`
- `quest_id`
- `node_order`
- `node_type`
- `title`
- `summary`
- `content_json`
- `is_locked`
- `created_at`

### `quest_node_progress`

Purpose:

- progress node per user.

Columns:

- `id`
- `user_id`
- `quest_id`
- `node_id`
- `status`
- `first_completed_at`
- `last_accessed_at`

### `quest_progress`

Purpose:

- ringkasan progress quest per user.

Columns:

- `id`
- `user_id`
- `quest_id`
- `completed_nodes_count`
- `progress_percentage`
- `status`
- `updated_at`

## 3.5 Lessons and Quizzes

### `lessons`

Purpose:

- jika node lesson perlu dipisah menjadi entity sendiri.

Columns:

- `id`
- `quest_id`
- `node_id`
- `title`
- `content_json`
- `estimated_minutes`
- `created_at`

### `quizzes`

Purpose:

- quiz per node/lesson.

Columns:

- `id`
- `quest_id`
- `node_id`
- `title`
- `quiz_type`
- `reward_xp`
- `reward_coins`
- `created_at`

### `quiz_questions`

Columns:

- `id`
- `quiz_id`
- `question_order`
- `question_text`
- `options_json`
- `correct_answer`
- `explanation_text`

### `quiz_attempts`

Purpose:

- menyimpan attempt agar reward tidak dobel.

Columns:

- `id`
- `user_id`
- `quiz_id`
- `score`
- `passed`
- `reward_granted`
- `attempt_number`
- `created_at`

## 3.6 Gamification

### `gamification_profiles`

Purpose:

- player profile user.

Columns:

- `id`
- `user_id`
- `xp`
- `coins`
- `level`
- `rank`
- `streak`
- `last_active_date`
- `updated_at`

### `gamification_events`

Purpose:

- ledger semua event reward.

Columns:

- `id`
- `user_id`
- `event_type`
- `source_id`
- `source_type`
- `xp_delta`
- `coins_delta`
- `metadata_json`
- `created_at`

### `daily_missions`

Purpose:

- mission harian per user.

Columns:

- `id`
- `user_id`
- `mission_date`
- `title`
- `mission_type`
- `target`
- `progress`
- `reward_xp`
- `reward_coins`
- `completed`
- `claimed`
- `created_at`
- `updated_at`

### `trophies`

Purpose:

- definisi trophy.

Columns:

- `id`
- `code`
- `title`
- `description`
- `icon_key`
- `unlock_condition_json`

### `user_trophies`

Purpose:

- trophy yang sudah terbuka.

Columns:

- `id`
- `user_id`
- `trophy_id`
- `unlocked_at`

## 3.7 Coach and Reflection

### `coach_conversations`

Purpose:

- simpan chat coach.

Columns:

- `id`
- `user_id`
- `context_type`
- `context_id`
- `role`
- `message`
- `created_at`

### `weekly_reflections`

Purpose:

- refleksi periodik user.

Columns:

- `id`
- `user_id`
- `week_key`
- `reflection_json`
- `created_at`

## 3.8 Portfolio and Readiness

### `portfolio_missions`

Purpose:

- mini-project atau proof task.

Columns:

- `id`
- `roadmap_id`
- `phase_id`
- `title`
- `description`
- `submission_type`
- `reward_xp`
- `created_at`

### `portfolio_submissions`

Purpose:

- submission user.

Columns:

- `id`
- `user_id`
- `mission_id`
- `submission_url`
- `submission_text`
- `status`
- `feedback_json`
- `submitted_at`

### `readiness_profiles`

Purpose:

- summary readiness user toward target role.

Columns:

- `id`
- `user_id`
- `career_path_id`
- `readiness_score`
- `summary_json`
- `updated_at`

## 3.9 Billing and Analytics

### `subscriptions`

Columns:

- `id`
- `user_id`
- `provider`
- `plan_code`
- `status`
- `started_at`
- `expires_at`
- `created_at`

### `analytics_events`

Columns:

- `id`
- `user_id`
- `event_name`
- `properties_json`
- `created_at`

## 4. Key Relationships

Core relasi penting:

- `users -> user_profiles`
- `users -> career_assessments`
- `career_assessments -> career_assessment_questions`
- `career_assessments -> career_assessment_answers`
- `users -> career_match_results`
- `users -> career_paths`
- `career_paths -> roadmaps`
- `roadmaps -> roadmap_phases`
- `roadmap_phases -> roadmap_phase_skills`
- `roadmaps -> skill_quests`
- `skill_quests -> quest_nodes`
- `quest_nodes -> quizzes`
- `users -> gamification_profiles`
- `users -> coach_conversations`
- `users -> daily_missions`

## 5. Suggested Data Strategy

Gunakan kombinasi:

- relational fields untuk entity penting,
- `json/jsonb` untuk AI-generated rich structures,
- derived tables untuk query cepat.

Contohnya:

- roadmap full simpan di `roadmap_json`,
- tapi phase dan skill juga disalin ke table relasional agar mudah tracking.

## 6. Integrity Rules

- Satu user punya satu `gamification_profile`.
- Satu target role aktif harus terkait ke satu `career_path` aktif.
- Quiz reward hanya granted sekali per completion condition.
- Daily mission unique per user per date.
- Trophy unlock unique per user+trophy.

## 7. Migration Strategy

Kalau berasal dari schema H-Mate saat ini, evolusi yang disarankan:

- pertahankan `users`, `user_profiles`, `roadmaps`, `roadmap_progress`, `conversations`, `test_results`, `gamification_profiles`, `daily_quests` sebagai basis,
- tambahkan layer `career_paths`, `skill_quests`, `quest_nodes`, `quiz_attempts`, `gamification_events`, `portfolio_missions`, `readiness_profiles`.

## 8. Summary

Skema H-Mate 2.0 harus menjaga keseimbangan antara struktur relasional yang kuat dan fleksibilitas konten AI-generated. Career path, roadmap, skill quests, dan reward ledger adalah inti dari model data produk ini.
