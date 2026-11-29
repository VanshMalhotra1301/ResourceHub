-- ============================================================================
-- BU Resource Hub - Study Planner & Exam Tracker Incremental Migration (002)
-- ============================================================================
-- SAFETY GUARANTEES:
--   - Zero DROP TABLE, TRUNCATE, DELETE, or destructive changes to existing data.
--   - Preserves all existing auth.users, users_realtime, and user_feature_history rows.
--   - Strictly additive, idempotent, and enforced via PostgreSQL RLS (auth.uid() = user_id).
-- ============================================================================

CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Upcoming Exams Table
CREATE TABLE IF NOT EXISTS public.study_exams (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    subject text NOT NULL CHECK (char_length(trim(subject)) BETWEEN 1 AND 120),
    title text NOT NULL DEFAULT '' CHECK (char_length(title) <= 160),
    exam_date timestamp with time zone NOT NULL,
    syllabus text NOT NULL DEFAULT '' CHECK (char_length(syllabus) <= 4000),
    priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 2000),
    status text NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'completed', 'cancelled')),
    reminder_hours_before integer NOT NULL DEFAULT 24 CHECK (reminder_hours_before BETWEEN 1 AND 720),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Subject-Wise Study Plans Table
CREATE TABLE IF NOT EXISTS public.study_plans (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    exam_id uuid REFERENCES public.study_exams(id) ON DELETE SET NULL,
    subject text NOT NULL CHECK (char_length(trim(subject)) BETWEEN 1 AND 120),
    title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 160),
    target_date date,
    priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    daily_goal_minutes integer NOT NULL DEFAULT 60 CHECK (daily_goal_minutes BETWEEN 10 AND 720),
    notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 2000),
    status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'archived')),
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Study Topics, Tasks & Daily Goals Table
CREATE TABLE IF NOT EXISTS public.study_tasks (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    plan_id uuid REFERENCES public.study_plans(id) ON DELETE CASCADE,
    exam_id uuid REFERENCES public.study_exams(id) ON DELETE SET NULL,
    subject text NOT NULL CHECK (char_length(trim(subject)) BETWEEN 1 AND 120),
    title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 200),
    topic text NOT NULL DEFAULT '' CHECK (char_length(topic) <= 160),
    task_type text NOT NULL DEFAULT 'topic' CHECK (task_type IN ('topic', 'task', 'daily_goal', 'revision', 'pyq_practice')),
    target_date date NOT NULL,
    priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
    is_daily_goal boolean NOT NULL DEFAULT false,
    estimated_minutes integer NOT NULL DEFAULT 30 CHECK (estimated_minutes BETWEEN 5 AND 600),
    notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 1000),
    completed_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Personalized Reminders & Notification Centre Table
CREATE TABLE IF NOT EXISTS public.study_reminders (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    exam_id uuid REFERENCES public.study_exams(id) ON DELETE CASCADE,
    task_id uuid REFERENCES public.study_tasks(id) ON DELETE CASCADE,
    title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 180),
    message text NOT NULL DEFAULT '' CHECK (char_length(message) <= 600),
    remind_at timestamp with time zone NOT NULL,
    category text NOT NULL DEFAULT 'custom' CHECK (category IN ('exam_alert', 'overdue_task', 'daily_goal', 'custom')),
    is_read boolean NOT NULL DEFAULT false,
    is_dismissed boolean NOT NULL DEFAULT false,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Updated-At Triggers (idempotent)
DROP TRIGGER IF EXISTS trg_study_exams_updated_at ON public.study_exams;
CREATE TRIGGER trg_study_exams_updated_at
    BEFORE UPDATE ON public.study_exams
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_study_plans_updated_at ON public.study_plans;
CREATE TRIGGER trg_study_plans_updated_at
    BEFORE UPDATE ON public.study_plans
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

DROP TRIGGER IF EXISTS trg_study_tasks_updated_at ON public.study_tasks;
CREATE TRIGGER trg_study_tasks_updated_at
    BEFORE UPDATE ON public.study_tasks
    FOR EACH ROW EXECUTE PROCEDURE public.touch_updated_at();

-- 6. Performance Indexes for Per-User Filtering & Scheduling
CREATE INDEX IF NOT EXISTS idx_study_exams_user_date ON public.study_exams (user_id, exam_date ASC);
CREATE INDEX IF NOT EXISTS idx_study_plans_user_subject ON public.study_plans (user_id, subject);
CREATE INDEX IF NOT EXISTS idx_study_tasks_user_date ON public.study_tasks (user_id, target_date ASC);
CREATE INDEX IF NOT EXISTS idx_study_tasks_user_plan ON public.study_tasks (user_id, plan_id);
CREATE INDEX IF NOT EXISTS idx_study_tasks_user_status ON public.study_tasks (user_id, status);
CREATE INDEX IF NOT EXISTS idx_study_reminders_user_time ON public.study_reminders (user_id, is_dismissed, remind_at ASC);

-- 7. Strict Row-Level Security (RLS) User Isolation
ALTER TABLE public.study_exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_reminders ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO authenticated;
REVOKE ALL ON TABLE public.study_exams FROM anon;
REVOKE ALL ON TABLE public.study_plans FROM anon;
REVOKE ALL ON TABLE public.study_tasks FROM anon;
REVOKE ALL ON TABLE public.study_reminders FROM anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.study_exams TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.study_plans TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.study_tasks TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.study_reminders TO authenticated, service_role;

DO $$
DECLARE
    tbl text;
BEGIN
    FOREACH tbl IN ARRAY ARRAY['study_exams', 'study_plans', 'study_tasks', 'study_reminders'] LOOP
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = tbl AND policyname = 'Users manage own ' || tbl
        ) THEN
            EXECUTE format(
                'CREATE POLICY %I ON public.%I FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);',
                'Users manage own ' || tbl, tbl
            );
        END IF;
    END LOOP;
END $$;
