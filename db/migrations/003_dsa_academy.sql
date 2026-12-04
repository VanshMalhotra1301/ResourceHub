-- ============================================================================
-- BU Resource Hub - Skills Seekers DSA Academy Schema Migration (003)
-- ============================================================================
-- SAFETY GUARANTEES:
--   - Zero DROP TABLE, TRUNCATE, DELETE, or destructive changes to existing data.
--   - Preserves all existing auth.users, users_realtime, user_feature_history,
--     and Study Planner tables/rows.
--   - Strictly additive, idempotent, normalized (3NF), and protected via
--     PostgreSQL Row Level Security (auth.uid() = user_id on all user tables).
-- ============================================================================

CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ── 1. Curriculum Topics Catalog ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.dsa_topics (
    slug text PRIMARY KEY CHECK (char_length(trim(slug)) BETWEEN 2 AND 100),
    phase integer NOT NULL CHECK (phase BETWEEN 0 AND 4),
    phase_title text NOT NULL,
    sort_order integer NOT NULL CHECK (sort_order >= 0),
    title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 160),
    level text NOT NULL DEFAULT 'beginner' CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    estimated_hours numeric(4,1) NOT NULL DEFAULT 3.0 CHECK (estimated_hours > 0),
    summary text NOT NULL DEFAULT '',
    learning_objectives jsonb NOT NULL DEFAULT '[]'::jsonb,
    completion_criteria text NOT NULL DEFAULT '',
    revision_checkpoint text NOT NULL DEFAULT '',
    dsa_lab_path text NOT NULL DEFAULT '',
    dsa_lab_label text NOT NULL DEFAULT '',
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ── 2. Topic Prerequisites DAG ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.dsa_topic_prerequisites (
    topic_slug text NOT NULL REFERENCES public.dsa_topics(slug) ON DELETE CASCADE,
    prerequisite_slug text NOT NULL REFERENCES public.dsa_topics(slug) ON DELETE CASCADE,
    PRIMARY KEY (topic_slug, prerequisite_slug),
    CHECK (topic_slug <> prerequisite_slug)
);

-- ── 3. Structured Concept Lessons (1:1 or 1:N with Topics) ──────────────────
CREATE TABLE IF NOT EXISTS public.dsa_lessons (
    slug text PRIMARY KEY CHECK (char_length(trim(slug)) BETWEEN 2 AND 120),
    topic_slug text NOT NULL UNIQUE REFERENCES public.dsa_topics(slug) ON DELETE CASCADE,
    title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 180),
    concept_explanation text NOT NULL,
    why_useful text NOT NULL,
    intuition text NOT NULL,
    step_by_step jsonb NOT NULL DEFAULT '[]'::jsonb,
    pseudocode text NOT NULL DEFAULT '',
    time_complexity text NOT NULL DEFAULT '',
    space_complexity text NOT NULL DEFAULT '',
    common_mistakes jsonb NOT NULL DEFAULT '[]'::jsonb,
    edge_cases jsonb NOT NULL DEFAULT '[]'::jsonb,
    when_to_use jsonb NOT NULL DEFAULT '[]'::jsonb,
    approach_comparison text NOT NULL DEFAULT '',
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ── 4. Shared Verified Coding Problems Catalogue ────────────────────────────
CREATE TABLE IF NOT EXISTS public.dsa_problems (
    slug text PRIMARY KEY CHECK (char_length(trim(slug)) BETWEEN 2 AND 120),
    title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 180),
    difficulty text NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
    primary_topic_slug text NOT NULL REFERENCES public.dsa_topics(slug) ON DELETE RESTRICT,
    pattern_tag text NOT NULL DEFAULT '',
    platform text NOT NULL DEFAULT 'LeetCode' CHECK (platform IN ('LeetCode', 'GeeksforGeeks', 'CSES', 'Other')),
    external_url text NOT NULL CHECK (external_url ~ '^https?://'),
    link_verified boolean NOT NULL DEFAULT true,
    source_attribution text NOT NULL DEFAULT 'Skills Seekers Curated Curriculum',
    statement_summary text NOT NULL DEFAULT '',
    examples jsonb NOT NULL DEFAULT '[]'::jsonb,
    constraints jsonb NOT NULL DEFAULT '[]'::jsonb,
    edge_cases jsonb NOT NULL DEFAULT '[]'::jsonb,
    learning_objective text NOT NULL DEFAULT '',
    brute_force_intuition text NOT NULL DEFAULT '',
    optimization_direction text NOT NULL DEFAULT '',
    expected_time text NOT NULL DEFAULT '',
    expected_space text NOT NULL DEFAULT '',
    hints jsonb NOT NULL DEFAULT '[]'::jsonb,
    related_slugs jsonb NOT NULL DEFAULT '[]'::jsonb,
    sort_order integer NOT NULL DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ── 5. Many-to-Many Problem-to-Topic Relationships ──────────────────────────
CREATE TABLE IF NOT EXISTS public.dsa_problem_topics (
    problem_slug text NOT NULL REFERENCES public.dsa_problems(slug) ON DELETE CASCADE,
    topic_slug text NOT NULL REFERENCES public.dsa_topics(slug) ON DELETE CASCADE,
    is_primary boolean NOT NULL DEFAULT false,
    PRIMARY KEY (problem_slug, topic_slug)
);

-- ── 6. Learning Tracks & Modules ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.dsa_tracks (
    slug text PRIMARY KEY CHECK (char_length(trim(slug)) BETWEEN 2 AND 80),
    title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 140),
    subtitle text NOT NULL DEFAULT '',
    target_audience text NOT NULL DEFAULT 'All Levels',
    sort_order integer NOT NULL DEFAULT 0,
    source_note text NOT NULL DEFAULT 'Skills Seekers original curated learning path',
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.dsa_track_modules (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    track_slug text NOT NULL REFERENCES public.dsa_tracks(slug) ON DELETE CASCADE,
    module_slug text NOT NULL,
    title text NOT NULL,
    sort_order integer NOT NULL DEFAULT 0,
    UNIQUE (track_slug, module_slug)
);

CREATE TABLE IF NOT EXISTS public.dsa_track_problems (
    track_slug text NOT NULL REFERENCES public.dsa_tracks(slug) ON DELETE CASCADE,
    problem_slug text NOT NULL REFERENCES public.dsa_problems(slug) ON DELETE CASCADE,
    module_slug text NOT NULL DEFAULT 'core',
    position integer NOT NULL CHECK (position >= 1),
    PRIMARY KEY (track_slug, problem_slug)
);

-- ── 7. Per-User Topic Progress (Strictly Isolated) ──────────────────────────
CREATE TABLE IF NOT EXISTS public.dsa_user_topic_progress (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    topic_slug text NOT NULL REFERENCES public.dsa_topics(slug) ON DELETE CASCADE,
    status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed', 'needs_revision')),
    lesson_completed boolean NOT NULL DEFAULT false,
    revision_count integer NOT NULL DEFAULT 0 CHECK (revision_count >= 0),
    last_studied_at timestamp with time zone,
    next_review_at timestamp with time zone,
    personal_notes text NOT NULL DEFAULT '' CHECK (char_length(personal_notes) <= 4000),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (user_id, topic_slug)
);

-- ── 8. Per-User Problem Progress, Bookmarks, Notes & Spaced Revision ────────
CREATE TABLE IF NOT EXISTS public.dsa_user_problem_progress (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    problem_slug text NOT NULL REFERENCES public.dsa_problems(slug) ON DELETE CASCADE,
    status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'attempted', 'solved', 'needs_revision')),
    is_bookmarked boolean NOT NULL DEFAULT false,
    personal_notes text NOT NULL DEFAULT '' CHECK (char_length(personal_notes) <= 4000),
    hints_used integer NOT NULL DEFAULT 0 CHECK (hints_used BETWEEN 0 AND 4),
    attempts_count integer NOT NULL DEFAULT 0 CHECK (attempts_count >= 0),
    confidence_level integer NOT NULL DEFAULT 3 CHECK (confidence_level BETWEEN 1 AND 5),
    guided_step integer NOT NULL DEFAULT 1 CHECK (guided_step BETWEEN 1 AND 9),
    solved_at timestamp with time zone,
    last_practiced_at timestamp with time zone,
    next_review_at timestamp with time zone,
    revision_count integer NOT NULL DEFAULT 0 CHECK (revision_count >= 0),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (user_id, problem_slug)
);

-- ── 9. Per-User Daily Practice Activity History (Heatmap & Streak) ──────────
CREATE TABLE IF NOT EXISTS public.dsa_user_practice_history (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    problem_slug text REFERENCES public.dsa_problems(slug) ON DELETE SET NULL,
    topic_slug text REFERENCES public.dsa_topics(slug) ON DELETE SET NULL,
    activity_type text NOT NULL CHECK (activity_type IN ('lesson_completed', 'problem_attempted', 'problem_solved', 'problem_revised', 'guided_practice')),
    practice_date date NOT NULL DEFAULT (timezone('utc'::text, now())::date),
    minutes_spent integer NOT NULL DEFAULT 15 CHECK (minutes_spent BETWEEN 1 AND 480),
    notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 400),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ── 10. Per-User Study Plan & Target Preferences ────────────────────────────
CREATE TABLE IF NOT EXISTS public.dsa_user_preferences (
    user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    active_track_slug text NOT NULL DEFAULT 'complete-roadmap' REFERENCES public.dsa_tracks(slug) ON DELETE SET DEFAULT,
    experience_level text NOT NULL DEFAULT 'beginner' CHECK (experience_level IN ('beginner', 'intermediate', 'advanced')),
    daily_problem_target integer NOT NULL DEFAULT 2 CHECK (daily_problem_target BETWEEN 1 AND 20),
    daily_minutes_target integer NOT NULL DEFAULT 60 CHECK (daily_minutes_target BETWEEN 15 AND 480),
    weekly_goal_problems integer NOT NULL DEFAULT 12 CHECK (weekly_goal_problems BETWEEN 1 AND 100),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ── 11. Updated-At Triggers (Idempotent) ────────────────────────────────────
DROP TRIGGER IF EXISTS trg_dsa_topics_updated_at ON public.dsa_topics;
CREATE TRIGGER trg_dsa_topics_updated_at
    BEFORE UPDATE ON public.dsa_topics
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_dsa_lessons_updated_at ON public.dsa_lessons;
CREATE TRIGGER trg_dsa_lessons_updated_at
    BEFORE UPDATE ON public.dsa_lessons
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_dsa_problems_updated_at ON public.dsa_problems;
CREATE TRIGGER trg_dsa_problems_updated_at
    BEFORE UPDATE ON public.dsa_problems
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_dsa_user_topic_progress_updated_at ON public.dsa_user_topic_progress;
CREATE TRIGGER trg_dsa_user_topic_progress_updated_at
    BEFORE UPDATE ON public.dsa_user_topic_progress
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_dsa_user_problem_progress_updated_at ON public.dsa_user_problem_progress;
CREATE TRIGGER trg_dsa_user_problem_progress_updated_at
    BEFORE UPDATE ON public.dsa_user_problem_progress
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_dsa_user_preferences_updated_at ON public.dsa_user_preferences;
CREATE TRIGGER trg_dsa_user_preferences_updated_at
    BEFORE UPDATE ON public.dsa_user_preferences
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

-- ── 12. Performance Indexes ─────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_dsa_topics_phase_order ON public.dsa_topics (phase, sort_order);
CREATE INDEX IF NOT EXISTS idx_dsa_problems_topic_diff ON public.dsa_problems (primary_topic_slug, difficulty, sort_order);
CREATE INDEX IF NOT EXISTS idx_dsa_track_problems_pos ON public.dsa_track_problems (track_slug, position);
CREATE INDEX IF NOT EXISTS idx_dsa_user_topic_user_status ON public.dsa_user_topic_progress (user_id, status);
CREATE INDEX IF NOT EXISTS idx_dsa_user_prob_user_status ON public.dsa_user_problem_progress (user_id, status);
CREATE INDEX IF NOT EXISTS idx_dsa_user_prob_user_review ON public.dsa_user_problem_progress (user_id, next_review_at);
CREATE INDEX IF NOT EXISTS idx_dsa_user_prob_user_bm ON public.dsa_user_problem_progress (user_id, is_bookmarked) WHERE is_bookmarked = true;
CREATE INDEX IF NOT EXISTS idx_dsa_history_user_date ON public.dsa_user_practice_history (user_id, practice_date DESC);

-- ── 13. Row-Level Security (Strict Isolation + Safe Public Read Catalog) ────
ALTER TABLE public.dsa_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_topic_prerequisites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_problem_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_track_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_track_problems ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.dsa_user_topic_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_user_problem_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_user_practice_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dsa_user_preferences ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Public read-only access for curriculum reference tables
GRANT SELECT ON TABLE
    public.dsa_topics,
    public.dsa_topic_prerequisites,
    public.dsa_lessons,
    public.dsa_problems,
    public.dsa_problem_topics,
    public.dsa_tracks,
    public.dsa_track_modules,
    public.dsa_track_problems
TO anon, authenticated, service_role;

GRANT ALL ON TABLE
    public.dsa_topics,
    public.dsa_topic_prerequisites,
    public.dsa_lessons,
    public.dsa_problems,
    public.dsa_problem_topics,
    public.dsa_tracks,
    public.dsa_track_modules,
    public.dsa_track_problems
TO service_role;

-- Zero anon access on any per-user table
REVOKE ALL ON TABLE
    public.dsa_user_topic_progress,
    public.dsa_user_problem_progress,
    public.dsa_user_practice_history,
    public.dsa_user_preferences
FROM anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
    public.dsa_user_topic_progress,
    public.dsa_user_problem_progress,
    public.dsa_user_practice_history,
    public.dsa_user_preferences
TO authenticated, service_role;

DO $$
DECLARE
    cat_tbl text;
    usr_tbl text;
BEGIN
    FOREACH cat_tbl IN ARRAY ARRAY[
        'dsa_topics', 'dsa_topic_prerequisites', 'dsa_lessons', 'dsa_problems',
        'dsa_problem_topics', 'dsa_tracks', 'dsa_track_modules', 'dsa_track_problems'
    ] LOOP
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = cat_tbl AND policyname = 'Public read ' || cat_tbl
        ) THEN
            EXECUTE format(
                'CREATE POLICY %I ON public.%I FOR SELECT TO anon, authenticated USING (true);',
                'Public read ' || cat_tbl, cat_tbl
            );
        END IF;
    END LOOP;

    FOREACH usr_tbl IN ARRAY ARRAY[
        'dsa_user_topic_progress', 'dsa_user_problem_progress',
        'dsa_user_practice_history', 'dsa_user_preferences'
    ] LOOP
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = usr_tbl AND policyname = 'Users manage own ' || usr_tbl
        ) THEN
            EXECUTE format(
                'CREATE POLICY %I ON public.%I FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);',
                'Users manage own ' || usr_tbl, usr_tbl
            );
        END IF;
    END LOOP;
END $$;
