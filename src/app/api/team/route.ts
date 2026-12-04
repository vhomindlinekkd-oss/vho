import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export async function GET() {
  const data = readSiteData() as any;
  return NextResponse.json({ team: data.team || [] });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    const team = data.team || [];
    const member = {
      id: `team-${Date.now()}`,
      name: String(body.name || '').trim(),
      role: String(body.role || 'Specialist').trim(),
      bio: String(body.bio || '').trim(),
      imageUrl: String(body.imageUrl || '').trim(),
    };
    if (!member.name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    team.push(member);
    data.team = team;
    writeSiteData(data);
    return NextResponse.json({ member }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to add team member' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  const data = readSiteData() as any;
  data.team = (data.team || []).filter((m: any) => m.id !== id);
  writeSiteData(data);
  return NextResponse.json({ deleted: id });
}
