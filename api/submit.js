// Vercel Serverless Function (ESM): Proxy form submissions to Google Apps Script
// Path: /api/submit

const GAS_URL = 'https://script.google.com/macros/s/AKfycbyZ_2lEXIVxb6T-dMs4czAvzSQKAZLSa7WqFtJSmWxUNc0XOdvEEDQelpHuCIZLBSRHjw/exec';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, message: 'submit proxy ready' });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, GET');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  let payload = {}
  try {
    if (typeof req.body === 'string') {
      payload = JSON.parse(req.body);
    } else if (req.body && typeof req.body === 'object') {
      payload = req.body;
    } else {
      // Attempt to read raw body if necessary
      let raw = '';
      await new Promise((resolve, reject) => {
        req.on('data', chunk => { raw += chunk; });
        req.on('end', resolve);
        req.on('error', reject);
      });
      payload = raw ? JSON.parse(raw) : {};
    }
  } catch (e) {
    return res.status(400).json({ ok: false, error: 'Invalid JSON body', detail: String(e && e.message || e) });
  }

  try {
    console.log('submit: form=%s size=%d', payload?.formName ?? '', (()=>{ try { return JSON.stringify(payload).length } catch { return 0 } })());
    const upstream = await fetch(GAS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json;charset=UTF-8' },
      body: JSON.stringify(payload)
    });

    const text = await upstream.text().catch(() => '');
    try { console.log('submit: upstream status=%d ct=%s body=%s', upstream.status, upstream.headers.get('content-type') || '', String(text).slice(0,200)); } catch {}

    if (!upstream.ok) {
      return res.status(upstream.status).json({ ok: false, error: 'Upstream error', detail: text });
    }

    const ct = upstream.headers.get('content-type') || '';
    let parsed = null;
    if (ct.includes('application/json')) {
      try { parsed = JSON.parse(text); } catch(_) { /* ignore parse error */ }
    }

    // Determine success based on upstream payload
    let isOK = true;
    let msg = '';
    if (parsed && typeof parsed === 'object') {
      if (parsed.ok === false) { isOK = false; msg = parsed.error || parsed.message || 'Upstream error'; }
      if (Object.prototype.hasOwnProperty.call(parsed, 'status') && parsed.status !== 'success') {
        isOK = false; msg = parsed.message || 'Upstream error';
      }
    }

    if (!isOK) {
      return res.status(502).json({ ok: false, error: 'Upstream error', detail: msg, result: parsed ?? text });
    }

    return res.status(200).json({ ok: true, result: parsed ?? text });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'Proxy request failed', detail: String(e && e.message || e) });
  }
};
