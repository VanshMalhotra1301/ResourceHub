-- ============================================================================
-- BU Resource Hub - Incremental, Non-Destructive Database Hardening (001)
-- ============================================================================
-- SAFETY GUARANTEES:
--   - Zero DROP, TRUNCATE, DELETE, or table recreation statements.
--   - Preserves all existing auth.users, public.users_realtime, and
--     public.user_feature_history records, UUIDs, and foreign keys.
--   - Safe to run multiple times (idempotent).
-- ============================================================================

-- 1. Composite index to speed up paginated/sorted user activity queries (GET /api/activity)
CREATE INDEX IF NOT EXISTS idx_user_feature_history_user_created
    ON public.user_feature_history (user_id, created_at DESC);

-- 2. Case-insensitive email lookup index on public.users_realtime
CREATE INDEX IF NOT EXISTS idx_users_realtime_email_lower
    ON public.users_realtime (LOWER(email));

-- 3. Non-destructive length/sanity constraints (NOT VALID avoids blocking on legacy rows)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'chk_user_feature_history_feature_len'
    ) THEN
        ALTER TABLE public.user_feature_history
            ADD CONSTRAINT chk_user_feature_history_feature_len
            CHECK (char_length(feature_name) BETWEEN 1 AND 120) NOT VALID;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'chk_user_feature_history_action_len'
    ) THEN
        ALTER TABLE public.user_feature_history
            ADD CONSTRAINT chk_user_feature_history_action_len
            CHECK (char_length(action) BETWEEN 1 AND 250) NOT VALID;
    END IF;
END $$;
