import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, ADMIN_USER_COOKIE, ADMIN_ROLE_COOKIE, getAdminSession } from '@/lib/admin-auth';
import { getUsers } from '@/lib/site-data';

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json(session);
}

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    const users = getUsers();
    const targetName = String(username || '').trim().toLowerCase();
    const matched = users.find(
      (u) =>
        (u.name.toLowerCase() === targetName || u.email.toLowerCase() === targetName) &&
        u.password === password &&
        u.status === 'Active'
    );

    if (!matched) {
      return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    const response = NextResponse.json({ authenticated: true, username: matched.name, role: matched.role });
    const cookieOpts = { httpOnly: true, sameSite: 'lax' as const, path: '/', maxAge: 60 * 60 * 24 * 7 };
    response.cookies.set(ADMIN_COOKIE_NAME, 'authenticated', cookieOpts);
    response.cookies.set(ADMIN_USER_COOKIE, matched.name, cookieOpts);
    response.cookies.set(ADMIN_ROLE_COOKIE, matched.role, cookieOpts);
    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false, username: '', role: '' });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  response.cookies.delete(ADMIN_USER_COOKIE);
  response.cookies.delete(ADMIN_ROLE_COOKIE);
  return response;
}
