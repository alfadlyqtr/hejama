import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sql } from '@vercel/postgres';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const contactsRes = await sql`SELECT id, name, phone, message, received_at FROM contact_forms ORDER BY received_at DESC;`;
    const testimonialsRes = await sql`SELECT id, name, rating, text, is_approved, submitted_at FROM testimonials ORDER BY submitted_at DESC;`;
    return NextResponse.json({
      contacts: contactsRes.rows,
      testimonials: testimonialsRes.rows,
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Database error', details: err?.message }, { status: 500 });
  }
}
