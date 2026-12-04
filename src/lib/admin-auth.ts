import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'vho_admin_auth';
export const ADMIN_USER_COOKIE = 'vho_admin_user';
export const ADMIN_ROLE_COOKIE = 'vho_admin_role';

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'reelux12345';
}

export async function getAdminSession(): Promise<{ authenticated: boolean; username: string; role: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (token !== 'authenticated') {
    return { authenticated: false, username: '', role: '' };
  }
  return {
    authenticated: true,
    username: cookieStore.get(ADMIN_USER_COOKIE)?.value || 'Reelux',
    role: cookieStore.get(ADMIN_ROLE_COOKIE)?.value || 'Super Admin',
  };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const session = await getAdminSession();
  return session.authenticated;
}
