import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getSupabaseService } from '@/lib/supabase';

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => null) as { id?: number } | null;
  const id = body?.id;
  if (!id || typeof id !== 'number') {
    return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
  }
  try {
    const supabase = getSupabaseService();
    const { error } = await supabase
      .from('testimonials')
      .update({ approved: true })
      .eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: 'Database error', details: err?.message }, { status: 500 });
  }
}
