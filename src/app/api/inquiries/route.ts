import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData, InquiryItem } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const data = readSiteData();
  return NextResponse.json({ inquiries: data.inquiries });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = readSiteData();
    const inquiry: InquiryItem = {
      id: `inq-${Date.now()}`,
      name: String(body.name || '').trim(),
      phone: String(body.phone || '').trim(),
      email: String(body.email || '').trim(),
      service: String(body.service || 'General Consultation').trim(),
      message: String(body.message || '').trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    if (!inquiry.name || !inquiry.phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    }
    data.inquiries.unshift(inquiry);
    writeSiteData(data);
    return NextResponse.json({ inquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id, status } = await request.json();
    const data = readSiteData();
    const item = data.inquiries.find((i) => i.id === id);
    if (!item) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }
    if (status === 'new' || status === 'contacted' || status === 'resolved') {
      item.status = status;
    }
    writeSiteData(data);
    return NextResponse.json({ inquiry: item });
  } catch {
    return NextResponse.json({ error: 'Failed to update inquiry' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing inquiry id' }, { status: 400 });
  }
  const data = readSiteData();
  data.inquiries = data.inquiries.filter((i) => i.id !== id);
  writeSiteData(data);
  return NextResponse.json({ deleted: id });
}
