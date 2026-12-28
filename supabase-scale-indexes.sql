-- Quantro · Ücretsiz Ölçeklendirme İndeksleri ve Boyut Koruması (Postgres 17)
-- İdempotent: tekrar çalıştırılsa veri silmez, hata vermez.
-- Supabase Free 500 MB kotasını bot/dev JSON saldırılarından korur
-- ve sınıf/arşiv sorgularını kapsayıcı indekslerle hızlandırır.

CREATE INDEX IF NOT EXISTS idx_classroom_subs_submitted
  ON public.classroom_submissions (class_code, submitted_at DESC);

CREATE INDEX IF NOT EXISTS idx_lab_experiments_mod_missions
  ON public.lab_experiments (module_id, missions_done DESC, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_classrooms_institution
  ON public.classrooms (institution)
  WHERE institution <> '';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'chk_lab_exp_payload_size'
  ) THEN
    ALTER TABLE public.lab_experiments
      ADD CONSTRAINT chk_lab_exp_payload_size
      CHECK (pg_column_size(payload) <= 16384);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'chk_cls_sub_breakdown_size'
  ) THEN
    ALTER TABLE public.classroom_submissions
      ADD CONSTRAINT chk_cls_sub_breakdown_size
      CHECK (pg_column_size(module_breakdown) <= 4096);
  END IF;
END $$;
