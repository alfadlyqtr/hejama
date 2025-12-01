-- Supabase analytics schema for hejama.qa

-- 1) Main table to log page views
CREATE TABLE IF NOT EXISTS public.page_views (
  id           bigserial PRIMARY KEY,
  path         text        NOT NULL,
  occurred_at  timestamptz NOT NULL DEFAULT now(),
  country      text,
  device       text,
  browser      text,
  referrer     text
);

-- Helpful index for time‑range + path queries
CREATE INDEX IF NOT EXISTS idx_page_views_occurred_at
  ON public.page_views (occurred_at DESC);

CREATE INDEX IF NOT EXISTS idx_page_views_path
  ON public.page_views (path);

CREATE INDEX IF NOT EXISTS idx_page_views_country
  ON public.page_views (country);

CREATE INDEX IF NOT EXISTS idx_page_views_device
  ON public.page_views (device);


-- 2) Example: aggregate for last 30 days visitors/pageviews
--    Run as a SQL query in Supabase to test numbers.
--    You do NOT need to save this as a view unless you want to.
/*
SELECT
  COUNT(*)::bigint                AS pageviews_30d,
  COUNT(DISTINCT path)::bigint    AS unique_paths_30d,
  MIN(occurred_at)                AS first_view_30d,
  MAX(occurred_at)                AS last_view_30d
FROM public.page_views
WHERE occurred_at >= now() - interval '30 days';
*/

-- 3) Example: top pages for last 30 days
/*
SELECT
  path,
  COUNT(*)::bigint AS views
FROM public.page_views
WHERE occurred_at >= now() - interval '30 days'
GROUP BY path
ORDER BY views DESC
LIMIT 20;
*/

-- 4) Example: device and country breakdown (last 30 days)
/*
SELECT device, COUNT(*)::bigint AS views
FROM public.page_views
WHERE occurred_at >= now() - interval '30 days'
GROUP BY device
ORDER BY views DESC;

SELECT country, COUNT(*)::bigint AS views
FROM public.page_views
WHERE occurred_at >= now() - interval '30 days'
GROUP BY country
ORDER BY views DESC;
*/
