# Analytics Security & Setup Guide

## ⚠️ CRITICAL: Supabase Row Level Security (RLS)

The `page_views` table **MUST** have Row Level Security (RLS) enabled with strict policies to prevent abuse.

### Required RLS Policies

Run these in Supabase SQL Editor:

```sql
-- 1. Enable RLS on page_views table
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

-- 2. Allow anonymous INSERT only (for tracking)
CREATE POLICY "Allow anonymous insert on page_views"
  ON public.page_views
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 3. Allow authenticated users (admin) to SELECT (for dashboard)
CREATE POLICY "Allow authenticated select on page_views"
  ON public.page_views
  FOR SELECT
  TO authenticated
  USING (true);

-- 4. Prevent all other operations from anonymous users
-- (DELETE, UPDATE are blocked by default when no policy exists)
```

### Why This Matters

- The Supabase anonymous key is exposed in `analytics-track.js` (client-side).
- Without RLS, anyone could:
  - Read all analytics data
  - Delete or modify existing page views
  - Spam the table with fake data
- With the policies above:
  - Anonymous users can **only INSERT** into `page_views`
  - Only authenticated admin users can **read** the data
  - No one can UPDATE or DELETE

### Verification

After applying RLS policies, test:

1. **Public page tracking works:**
   - Visit your site (not logged in)
   - Check Supabase: new row should appear in `page_views`

2. **Admin dashboard works:**
   - Log in to `/ad`
   - Analytics tab should show data from `page_views`

3. **Unauthorized access blocked:**
   - Try to query `page_views` from browser console using anon key:
     ```js
     // This should FAIL (no SELECT policy for anon)
     await supabase.from('page_views').select('*')
     ```

## Performance Optimization (P4 - Monitor)

### Indexing

The SQL migration already includes indexes on:
- `occurred_at` (for time-range queries)
- `path` (for top pages aggregation)
- `country` (for geo breakdown)
- `device` (for device breakdown)

If queries become slow as data grows:
- Monitor Supabase dashboard → Performance
- Consider materialized views for common aggregations
- Implement data archival (move old data to separate table)

### Client-Side Tracking Load

Current implementation:
- Each page view = 1 INSERT to Supabase
- Fails silently if network/DB unavailable
- Does not block page render

If traffic is very high:
- Monitor Supabase usage/costs
- Consider batching (collect multiple events, send in bulk)
- Or use edge function to rate-limit per IP

## Environment Variables

No additional env vars needed for basic setup. The Supabase URL and anon key are already in use across the site.

For future enhancements (e.g., server-side tracking with country detection):
- `SUPABASE_SERVICE_ROLE_KEY` (for server-side inserts with geo data)
