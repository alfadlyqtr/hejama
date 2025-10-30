import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getSupabaseService } from '@/lib/supabase';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const supabase = getSupabaseService();
    const { data: contacts, error: cErr } = await supabase
      .from('contact_forms')
      .select('id, name, phone, message, created_at')
      .order('created_at', { ascending: false });
    if (cErr) throw cErr;

    const { data: testimonials, error: tErr } = await supabase
      .from('testimonials')
      .select('id, name, rating, text, approved, created_at')
      .order('created_at', { ascending: false });
    if (tErr) throw tErr;

    // Map field names to what the existing UI expects
    const contactsMapped = (contacts || []).map((r: any) => ({
      id: r.id,
      name: r.name,
      phone: r.phone,
      message: r.message,
      received_at: r.created_at,
    }));
    const testimonialsMapped = (testimonials || []).map((r: any) => ({
      id: r.id,
      name: r.name,
      rating: r.rating,
      text: r.text,
      is_approved: r.approved,
      submitted_at: r.created_at,
    }));

    return NextResponse.json({ contacts: contactsMapped, testimonials: testimonialsMapped });
  } catch (err: any) {
    return NextResponse.json({ error: 'Database error', details: err?.message }, { status: 500 });
  }
}
