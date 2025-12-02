-- Super simple nav click counter table
-- Just stores: which button + how many times clicked

CREATE TABLE IF NOT EXISTS public.nav_clicks (
  nav_key TEXT PRIMARY KEY,
  click_count INTEGER DEFAULT 0,
  last_clicked_at TIMESTAMPTZ DEFAULT NOW()
);

-- Simple function: increment the counter for a nav button
CREATE OR REPLACE FUNCTION public.increment_nav_click(nav_key TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.nav_clicks (nav_key, click_count, last_clicked_at)
  VALUES (nav_key, 1, NOW())
  ON CONFLICT (nav_key)
  DO UPDATE SET
    click_count = nav_clicks.click_count + 1,
    last_clicked_at = NOW();
END;
$$;

-- Allow anyone to call this function (it's just a counter)
GRANT EXECUTE ON FUNCTION public.increment_nav_click(TEXT) TO anon;
GRANT EXECUTE ON FUNCTION public.increment_nav_click(TEXT) TO authenticated;

-- Allow reading the counts
GRANT SELECT ON public.nav_clicks TO anon;
GRANT SELECT ON public.nav_clicks TO authenticated;
