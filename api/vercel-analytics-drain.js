// Vercel Web Analytics Drain endpoint -> Supabase
// Runtime: Node.js serverless function (ESM)

import crypto from 'crypto';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
// Set this in Vercel env vars to the "Signature Verification Secret" from the Drains UI
const VERCEL_DRAIN_SECRET = process.env.VERCEL_DRAIN_SECRET;

const MAX_BATCH_SIZE = 500;

function verifySignature(reqBody, signatureHeader) {
  if (!VERCEL_DRAIN_SECRET || !signatureHeader) return false;

  try {
    const raw = typeof reqBody === 'string' ? reqBody : JSON.stringify(reqBody || {});
    const hmac = crypto.createHmac('sha1', VERCEL_DRAIN_SECRET);
    hmac.update(raw, 'utf8');
    const expected = hmac.digest('hex');

    const sigBuf = Buffer.from(String(signatureHeader), 'utf8');
    const expBuf = Buffer.from(expected, 'utf8');
    if (sigBuf.length !== expBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch (_e) {
    return false;
  }
}

/**
 * Helper to insert events into Supabase via PostgREST.
 * We use the service role key so this must ONLY run server-side on Vercel.
 */
async function insertEventsIntoSupabase(events) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
    return { ok: false };
  }

  const rows = events.map((evt) => {
    const e = evt || {};
    return {
      project_id: e.projectId || e.project_id || null,
      session_id: e.sessionId || e.session_id || null,
      path: e.path || e.url_path || e.url || null,
      url: e.url || null,
      country: e.country || null,
      device: e.device || e.deviceType || null,
      browser: e.browser || null,
      event_name: e.event || e.eventName || null,
      payload: e,
    };
  });

  const endpoint = `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/vercel_analytics_events`;

  // Chunk into smaller batches to avoid very large payloads
  const batches = [];
  for (let i = 0; i < rows.length; i += MAX_BATCH_SIZE) {
    batches.push(rows.slice(i, i + MAX_BATCH_SIZE));
  }

  for (const batch of batches) {
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimum',
      },
      body: JSON.stringify(batch),
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => '');
      console.error('Failed to insert vercel_analytics_events', resp.status, text);
      return { ok: false };
    }
  }

  return { ok: true };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const body = req.body;

    // If a drain secret is configured AND a signature header is present,
    // verify it. Otherwise, accept the request (useful for initial setup).
    const signature = req.headers['x-vercel-signature'] || req.headers['X-Vercel-Signature'];
    if (VERCEL_DRAIN_SECRET && signature) {
      if (!verifySignature(body, signature)) {
        console.warn('Invalid Vercel drain signature');
        return res.status(401).json({ error: 'Invalid signature' });
      }
    }

    // Drains can send a single event or an array of events
    const events = Array.isArray(body) ? body : [body];

    await insertEventsIntoSupabase(events);

    // Always return 200 so Vercel treats the drain as healthy
    return res.status(200).json({ received: events.length });
  } catch (error) {
    console.error('Error in vercel-analytics-drain handler', error);
    // Still respond 200 to avoid Vercel pausing the drain; we log the error for debugging
    return res.status(200).json({ received: 0 });
  }
}
