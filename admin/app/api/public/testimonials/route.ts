import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
// Runtime env mapping for Neon/Vercel env var names
if (!process.env.POSTGRES_URL && process.env.DATABASE_URL) {
  process.env.POSTGRES_URL = process.env.DATABASE_URL;
}
if (!process.env.POSTGRES_URL_NON_POOLING && process.env.DATABASE_URL_NON_POOLING) {
  process.env.POSTGRES_URL_NON_POOLING = process.env.DATABASE_URL_NON_POOLING;
}

function allowOrigin(origin?: string) {
  if (!origin) return '';
  try {
    const u = new URL(origin);
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') {
      return origin;
    }
  } catch {}
  const cfg = process.env.CORS_ALLOW_ORIGIN;
  return cfg || '';
}

function cors(res: NextResponse, origin?: string) {
  const allow = allowOrigin(origin) || '*';
  res.headers.set('Access-Control-Allow-Origin', allow);
  res.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  res.headers.set('Vary', 'Origin');
  return res;
}

export async function GET(req: NextRequest) {
  try {
    await sql`CREATE TABLE IF NOT EXISTS testimonials (
      id serial PRIMARY KEY,
      name text NOT NULL,
      rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
      text text NOT NULL,
      is_approved boolean NOT NULL DEFAULT false,
      submitted_at timestamptz NOT NULL DEFAULT NOW()
    );`;

    const { rows } = await sql`SELECT id, name, rating, text, submitted_at FROM testimonials WHERE is_approved = true ORDER BY submitted_at DESC LIMIT 24;`;
    return cors(NextResponse.json({ ok: true, testimonials: rows }), req.headers.get('origin') || undefined);
  } catch (err: any) {
    return cors(NextResponse.json({ ok: false, error: 'Server error', details: err?.message }, { status: 500 }), req.headers.get('origin') || undefined);
  }
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null) as { name?: string; rating?: number; text?: string } | null;
    const name = (body?.name || '').trim();
    const ratingRaw = (body?.rating as any);
    const rating = typeof ratingRaw === 'string' ? Number(ratingRaw) : ratingRaw;
    const text = (body?.text || '').trim();

    if (!name || !text || typeof rating !== 'number' || rating < 1 || rating > 5) {
      return cors(NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 }));
    }

    await sql`CREATE TABLE IF NOT EXISTS testimonials (
      id serial PRIMARY KEY,
      name text NOT NULL,
      rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
      text text NOT NULL,
      is_approved boolean NOT NULL DEFAULT false,
      submitted_at timestamptz NOT NULL DEFAULT NOW()
    );`;

    await sql`INSERT INTO testimonials (name, rating, text, is_approved) VALUES (${name}, ${rating}, ${text}, false);`;
    return cors(NextResponse.json({ ok: true }), req.headers.get('origin') || undefined);
  } catch (err: any) {
    return cors(NextResponse.json({ ok: false, error: 'Server error', details: err?.message }, { status: 500 }), req.headers.get('origin') || undefined);
  }
}
