import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const callbackUrl = encodeURIComponent(url.pathname + url.search);
  const isProtected = url.pathname.startsWith('/dashboard') || url.pathname.startsWith('/api/admin');

  if (!isProtected) return NextResponse.next();

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token) {
    url.pathname = '/login';
    url.search = `?callbackUrl=${callbackUrl}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/admin/:path*'],
};
