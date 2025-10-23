// Vercel Serverless Function (ESM): Proxy form submissions to Google Apps Script
// Path: /api/submit

const GAS_URL = 'https://script.google.com/macros/s/AKfycbwVUjW3xFrxEIYtCLeVgR05r_9AzWWfaPBcml7y3jcyHkAxtVnJ4OwIcKpwDrMNiw6R0A/exec';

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
    const upstream = await fetch(GAS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload)
    });

    const text = await upstream.text().catch(() => '');

    if (!upstream.ok) {
      return res.status(upstream.status).json({ ok: false, error: 'Upstream error', detail: text });
    }

    // Normalize success to JSON
    return res.status(200).json({ ok: true, result: text });
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'Proxy request failed', detail: String(e && e.message || e) });
  }
};
