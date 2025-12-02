import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://tpcjpbbfctlybywekhfq.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwY2pwYmJmY3RseWJ5d2VraGZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4NTE5MzUsImV4cCI6MjA3NzQyNzkzNX0.axXQ6aSmSV3PyoCnme0JaG4t2prDB8Lc00MYROAHn1o';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function detectDevice() {
  const w = window.innerWidth || document.documentElement.clientWidth || 0;
  if (w <= 640) return 'mobile';
  if (w <= 1024) return 'tablet';
  return 'desktop';
}

function detectBrowser() {
  const ua = navigator.userAgent || '';
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/Chrome\//i.test(ua)) return 'Chrome';
  if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return 'Safari';
  if (/Firefox\//i.test(ua)) return 'Firefox';
  return 'Other';
}

async function logPageView() {
  try {
    const path = (window.HEJAMA_TRACK_PATH && typeof window.HEJAMA_TRACK_PATH === 'string')
      ? window.HEJAMA_TRACK_PATH
      : (window.location.pathname || '/');
    const referrer = document.referrer || null;
    const device = detectDevice();
    const browser = detectBrowser();

    await supabase.from('page_views').insert({
      path,
      country: null,
      device,
      browser,
      referrer
    });
  } catch (_e) {
    // fail silently - never block the page
  }
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => logPageView());
  } else {
    logPageView();
  }

  // Global helper so other scripts (like bottom nav) can log nav click events
  window.hejamaTrackNavClick = async function(sectionKey) {
    try {
      const path = (window.HEJAMA_TRACK_PATH && typeof window.HEJAMA_TRACK_PATH === 'string')
        ? window.HEJAMA_TRACK_PATH
        : (window.location.pathname || '/');
      const referrer = document.referrer || null;
      const device = detectDevice();
      const browser = detectBrowser();

      const navData = {
        path,
        section: 'nav:' + String(sectionKey || '').toLowerCase(),
        country: null,
        device,
        browser,
        referrer,
        occurred_at: new Date().toISOString()
      };

      console.log('🔵 Tracking nav click:', navData);

      // Use direct fetch to bypass tracking prevention blocking Supabase client
      const response = await fetch('https://tpcjpbbfctlybywekhfq.supabase.co/rest/v1/page_views', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwY2pwYmJmY3RseWJ5d2VraGZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzI1MzQwNzEsImV4cCI6MjA0ODExMDA3MX0.r_T7vJqy3xqKjKHQU_DKJCZPRdUzQDFXC3ioJEe4Fhk',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwY2pwYmJmY3RseWJ5d2VraGZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzI1MzQwNzEsImV4cCI6MjA0ODExMDA3MX0.r_T7vJqy3xqKjKHQU_DKJCZPRdUzQDFXC3ioJEe4Fhk',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(navData)
      });
      
      if (!response.ok) {
        console.error('❌ Nav click insert error:', response.status, response.statusText);
      } else {
        console.log('✅ Nav click tracked successfully');
      }
    } catch (e) {
      console.error('❌ Nav click tracking exception:', e);
    }
  };
}
