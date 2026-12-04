import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData, SessionItem } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export async function GET() {
  const data = readSiteData();
  return NextResponse.json({ sessions: data.sessions });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData();
    const newSession: SessionItem = {
      id: `sess-${Date.now()}`,
      title: String(body.title || '').trim(),
      month: String(body.month || 'DEC').toUpperCase().slice(0, 3),
      day: String(body.day || '01').padStart(2, '0'),
      year: String(body.year || '2026'),
      time: String(body.time || '10:00 AM - 11:30 AM').trim(),
      location: String(body.location || 'VHO Holistic Center, Kakinada').trim(),
      category: String(body.category || 'Holistic Therapy').trim(),
      link: String(body.link || '/contact').trim(),
    };
    if (!newSession.title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }
    data.sessions.push(newSession);
    writeSiteData(data);
    return NextResponse.json({ session: newSession }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create session' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing session id' }, { status: 400 });
  }
  const data = readSiteData();
  data.sessions = data.sessions.filter((s) => s.id !== id);
  writeSiteData(data);
  return NextResponse.json({ deleted: id });
}
