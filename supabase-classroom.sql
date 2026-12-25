-- Quantro Classroom MVP · Öğretmen / Sınıf / Ödev Yönetim Şeması (Supabase)
-- Halka açık sınıf kodu doğrulaması + kontrollü ödev gönderimi (RLS aktif)

CREATE TABLE IF NOT EXISTS public.classrooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL CHECK (code ~ '^QTR-[A-Z0-9]{4,8}$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 100),
  teacher_name text NOT NULL CHECK (char_length(teacher_name) BETWEEN 2 AND 60),
  institution text NOT NULL DEFAULT '' CHECK (char_length(institution) <= 100),
  modules jsonb NOT NULL DEFAULT '[1,2,4]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.classroom_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_code text NOT NULL REFERENCES public.classrooms(code) ON DELETE CASCADE,
  student_name text NOT NULL CHECK (char_length(student_name) BETWEEN 2 AND 60),
  student_ref text NOT NULL DEFAULT '' CHECK (char_length(student_ref) <= 32),
  missions_done integer NOT NULL DEFAULT 0 CHECK (missions_done BETWEEN 0 AND 65),
  minutes_spent integer NOT NULL DEFAULT 0 CHECK (minutes_spent >= 0),
  module_breakdown jsonb NOT NULL DEFAULT '{}'::jsonb,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_classroom_subs_code
  ON public.classroom_submissions (class_code, missions_done DESC);

ALTER TABLE public.classrooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classroom_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "classrooms_select_public" ON public.classrooms;
CREATE POLICY "classrooms_select_public" ON public.classrooms FOR SELECT USING (true);

DROP POLICY IF EXISTS "classrooms_insert_public" ON public.classrooms;
CREATE POLICY "classrooms_insert_public" ON public.classrooms FOR INSERT
  WITH CHECK (code ~ '^QTR-[A-Z0-9]{4,8}$' AND char_length(title) BETWEEN 3 AND 100);

DROP POLICY IF EXISTS "classroom_subs_select_public" ON public.classroom_submissions;
CREATE POLICY "classroom_subs_select_public" ON public.classroom_submissions FOR SELECT USING (true);

DROP POLICY IF EXISTS "classroom_subs_insert_public" ON public.classroom_submissions;
CREATE POLICY "classroom_subs_insert_public" ON public.classroom_submissions FOR INSERT
  WITH CHECK (char_length(student_name) BETWEEN 2 AND 60 AND missions_done BETWEEN 0 AND 65);
