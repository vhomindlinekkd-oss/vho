import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

const DEFAULT_TEAM = [
  { id: 'team-1', name: 'N B MAANASA', role: 'President', bio: 'Executive Board', imageUrl: '' },
  { id: 'team-2', name: 'Sandhya Raju', role: 'Vice President', bio: 'Executive Board', imageUrl: '' },
  { id: 'team-3', name: 'Raju PSSN', role: 'Treasurer', bio: 'Executive Board', imageUrl: '' },
  { id: 'team-4', name: 'Nandika Jyothi Anand', role: 'Executive Member', bio: 'Executive Board', imageUrl: '' },
  { id: 'team-5', name: 'Dr.NBR Sharma M.D', role: 'Kakinada', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-6', name: 'Dr.Venakat Rao M.D', role: 'Kakinada', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-7', name: 'Jawaharlal Nehru', role: 'Deputy collector', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-8', name: 'N.Vijay Krishna Rao DSP', role: 'Hyderabad', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-9', name: 'Dr. M Srinivas Rao', role: 'Cardiologist', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-10', name: 'Prof. Jayanthu', role: 'HoD IIT', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-11', name: 'Samatha IRS', role: 'Chennai', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-12', name: 'Srividya', role: 'Mumbai', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-13', name: 'Srivinal malik', role: 'Gujarat', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-14', name: 'Dr. Visalakshmi MBBS', role: 'Orissa', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-15', name: 'Dr. Aneela Priya', role: 'DM(Gastro)', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-16', name: 'Dr. Sahit', role: 'Oncologist', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-17', name: 'Dr. Jahnavi', role: 'USA', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-18', name: 'Dr Vishanvi', role: 'UK', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-19', name: 'Rayudubabu K', role: 'Riyadh', bio: 'Advisory Board', imageUrl: '' },
  { id: 'team-20', name: 'Dr. Nandika Mahalakshmi Kumar', role: 'Psychologist & Counselor (Founder)', bio: 'Clinical & Holistic Team', imageUrl: '' },
  { id: 'team-21', name: 'Dr. Hyma Prasad', role: 'Dietitian & Yoga Trainer', bio: 'Clinical & Holistic Team', imageUrl: '' },
  { id: 'team-22', name: 'Dr. Jahnavi', role: 'Physiotherapist', bio: 'Clinical & Holistic Team', imageUrl: '' },
  { id: 'team-23', name: 'Dr. Seshu Kumari', role: 'Medical Consultant', bio: 'Clinical & Holistic Team', imageUrl: '' },
  { id: 'team-24', name: 'Dr. Vinjarupu Janardhan', role: 'Psychologist', bio: 'Clinical & Holistic Team', imageUrl: '' },
];

export async function GET() {
  const data = readSiteData() as any;
  const team = Array.isArray(data.team) && data.team.length > 0 ? data.team : DEFAULT_TEAM;
  return NextResponse.json({ team });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    const team = Array.isArray(data.team) && data.team.length > 0 ? data.team : [...DEFAULT_TEAM];
    const idx = team.findIndex((m: any) => m.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 });
    }
    team[idx] = { ...team[idx], ...body };
    data.team = team;
    writeSiteData(data);
    return NextResponse.json({ member: team[idx] });
  } catch {
    return NextResponse.json({ error: 'Failed to update member' }, { status: 400 });
  }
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
