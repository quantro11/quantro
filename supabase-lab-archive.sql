-- Quantro Lab · Bulut Deney Arşivi & Liderlik Tablosu (Supabase Migration)
-- Halka açık okuma + doğrulamalı ekleme (RLS aktif)

CREATE TABLE IF NOT EXISTS public.lab_experiments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author text NOT NULL CHECK (char_length(author) BETWEEN 2 AND 48),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 120),
  module_id integer NOT NULL CHECK (module_id BETWEEN 1 AND 13),
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  missions_done integer NOT NULL DEFAULT 0 CHECK (missions_done BETWEEN 0 AND 65),
  minutes_spent integer NOT NULL DEFAULT 0 CHECK (minutes_spent >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lab_experiments_created
  ON public.lab_experiments (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_lab_experiments_missions
  ON public.lab_experiments (missions_done DESC, minutes_spent DESC);

ALTER TABLE public.lab_experiments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "lab_experiments_select_public" ON public.lab_experiments;
CREATE POLICY "lab_experiments_select_public"
  ON public.lab_experiments
  FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "lab_experiments_insert_public" ON public.lab_experiments;
CREATE POLICY "lab_experiments_insert_public"
  ON public.lab_experiments
  FOR INSERT
  WITH CHECK (
    char_length(author) BETWEEN 2 AND 48
    AND char_length(title) BETWEEN 3 AND 120
    AND module_id BETWEEN 1 AND 13
  );
