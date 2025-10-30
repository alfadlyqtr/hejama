import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

function allowOrigin(origin?: string) {
  if (!origin) return '';
  try { const u = new URL(origin); if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return origin; } catch {}
  return process.env.CORS_ALLOW_ORIGIN || '';
}

function cors(res: NextResponse, origin?: string) {
  const allow = allowOrigin(origin) || '*';
  res.headers.set('Access-Control-Allow-Origin', allow);
  res.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  res.headers.set('Vary', 'Origin');
  return res;
}

export async function OPTIONS(req: Request) {
  return cors(new NextResponse(null, { status: 204 }), req.headers.get('origin') || undefined);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null) as { name?: string; phone?: string; message?: string } | null;
    const name = (body?.name || '').trim();
    const phone = (body?.phone || '').trim();
    const message = (body?.message || '').trim();

    if (!name || !phone || !message) {
      return cors(NextResponse.json({ ok: false, error: 'All fields are required' }, { status: 400 }), req.headers.get('origin') || undefined);
    }

    await sql`CREATE TABLE IF NOT EXISTS contact_forms (
      id serial PRIMARY KEY,
      name text NOT NULL,
      phone text NOT NULL,
      message text NOT NULL,
      received_at timestamptz NOT NULL DEFAULT NOW()
    );`;

    await sql`INSERT INTO contact_forms (name, phone, message) VALUES (${name}, ${phone}, ${message});`;
    return cors(NextResponse.json({ ok: true }), req.headers.get('origin') || undefined);
  } catch (err: any) {
    return cors(NextResponse.json({ ok: false, error: 'Server error', details: err?.message }, { status: 500 }), req.headers.get('origin') || undefined);
  }
}
