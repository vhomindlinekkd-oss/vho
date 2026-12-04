import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'vho_admin_auth';

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'vho-admin-2026';
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return token === 'authenticated';
}
