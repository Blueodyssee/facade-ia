import { NextRequest, NextResponse } from 'next/server';

// Mot de passe désactivé : le navigateur intégré de Cursor
// n'affiche pas la fenêtre HTTP Basic Auth.
export function middleware(_req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
