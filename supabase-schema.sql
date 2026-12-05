-- Run this once in your Supabase Dashboard -> SQL Editor:
CREATE TABLE IF NOT EXISTS public.vho_site_data (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.vho_site_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role full access"
  ON public.vho_site_data
  FOR ALL
  USING (true)
  WITH CHECK (true);
