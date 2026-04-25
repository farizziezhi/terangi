import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  const { response, user, supabase } = await updateSession(request);
  const { pathname } = request.nextUrl;

  // Protected routes — redirect to login if not authenticated
  const protectedPaths = ['/chat', '/jadwal', '/dashboard'];
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));

  if (isProtected && !user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from auth pages
  if ((pathname === '/login' || pathname === '/register') && user) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // ==========================================
  // Role-based dashboard guards
  // ==========================================
  if (user && pathname.startsWith('/dashboard/')) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    const role = profile?.role ?? 'user';

    // Guard: /dashboard/admin — only admin
    if (pathname.startsWith('/dashboard/admin') && role !== 'admin') {
      const redirectUrl = role === 'konselor' ? '/dashboard/konselor' : '/dashboard/user';
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }

    // Guard: /dashboard/konselor — only konselor
    if (pathname.startsWith('/dashboard/konselor') && role !== 'konselor') {
      const redirectUrl = role === 'admin' ? '/dashboard/admin' : '/dashboard/user';
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }

    // Guard: /dashboard/user — only user
    if (pathname.startsWith('/dashboard/user') && role !== 'user') {
      const redirectUrl = role === 'admin' ? '/dashboard/admin' : '/dashboard/konselor';
      return NextResponse.redirect(new URL(redirectUrl, request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};
