import { NextRequest, NextResponse } from 'next/server';

/**
 * Subdomain router for Codex Universe multi-portal architecture:
 * - admin.localhost:3000 / admin.codexuniverse.com       -> /super-admin & /super-admin/login
 * - business.localhost:3000 / business.codexuniverse.com -> /erp & /erp/login
 * - community.localhost:3000 / community.codexuniverse.com -> /community & /community/login
 * - localhost:3000 / *.vercel.app / codexuniverse.com    -> Direct routes work as-is
 */
export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') || '').toLowerCase();
  const { pathname } = req.nextUrl;

  // Skip static assets & Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  let subdomain = '';
  if (host.includes('.localhost')) {
    subdomain = host.split('.localhost')[0];
  } else if (host.endsWith('.codexuniverse.com')) {
    subdomain = host.replace('.codexuniverse.com', '').split(':')[0];
  }

  if (subdomain === 'admin') {
    if (pathname === '/' || pathname === '') {
      return NextResponse.rewrite(new URL('/super-admin', req.url));
    }
    if (pathname === '/login') {
      return NextResponse.rewrite(new URL('/super-admin/login', req.url));
    }
  }

  if (subdomain === 'business' || subdomain === 'erp') {
    if (pathname === '/' || pathname === '') {
      return NextResponse.rewrite(new URL('/erp', req.url));
    }
    if (pathname === '/login') {
      return NextResponse.rewrite(new URL('/erp/login', req.url));
    }
  }

  if (subdomain === 'community') {
    if (pathname === '/' || pathname === '') {
      return NextResponse.rewrite(new URL('/community', req.url));
    }
    if (pathname === '/login') {
      return NextResponse.rewrite(new URL('/community/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
