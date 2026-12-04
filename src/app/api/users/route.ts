import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData, StaffUser, getUsers } from '@/lib/site-data';
import { getAdminSession } from '@/lib/admin-auth';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get('public') === '1') {
    const users = getUsers()
      .filter((u) => u.status === 'Active')
      .map((u) => ({ id: u.id, name: u.name, role: u.role }));
    return NextResponse.json({ users });
  }
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const users = getUsers();
  if (session.role !== 'Super Admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated || session.role !== 'Super Admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  try {
    const body = await request.json();
    const data = readSiteData();
    const users = getUsers().slice();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const password = String(body.password || 'vho12345').trim();
    const role = body.role === 'Editor' || body.role === 'Support Agent' || body.role === 'Viewer' ? body.role : 'Editor';
    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }
    const newUser: StaffUser = {
      id: `u-${Date.now()}`,
      name,
      email,
      role,
      status: 'Active',
      password,
    };
    users.push(newUser);
    data.users = users;
    writeSiteData(data);
    return NextResponse.json({ user: newUser }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create user' }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated || session.role !== 'Super Admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  try {
    const body = await request.json();
    const data = readSiteData();
    const users = getUsers().slice();
    const idx = users.findIndex((u) => u.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    if (typeof body.password === 'string' && body.password.trim()) {
      users[idx].password = body.password.trim();
    }
    if (body.status === 'Active' || body.status === 'Suspended') {
      users[idx].status = body.status;
    }
    data.users = users;
    writeSiteData(data);
    return NextResponse.json({ user: users[idx] });
  } catch {
    return NextResponse.json({ error: 'Failed to update user' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated || session.role !== 'Super Admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing user id' }, { status: 400 });
  }
  const data = readSiteData();
  const users = getUsers().filter((u) => !(u.id === id && u.role !== 'Super Admin'));
  data.users = users;
  writeSiteData(data);
  return NextResponse.json({ deleted: id });
}
