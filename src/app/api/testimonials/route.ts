import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData } from '@/lib/site-data';
import { getAdminSession } from '@/lib/admin-auth';

const DEFAULT_TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Lakshmi Narayana',
    rating: 5,
    source: 'Google Review',
    text: 'Compassionate geriatric care and genuine holistic healing. Dr. Nandika Mahalakshmi Kumar and her team take extraordinary care of elders in Kakinada.',
  },
  {
    id: 'rev-2',
    name: 'Padmavathi Devi',
    rating: 5,
    source: 'Google Review',
    text: 'Reiki and Bach Flower therapy sessions brought immense peace and recovery for my family. Very supportive staff and calm environment.',
  },
  {
    id: 'rev-3',
    name: 'Subba Rao',
    rating: 5,
    source: 'Google Review',
    text: 'Best home nursing and senior wellness support in East Godavari. Highly trustworthy NGO dedicated to community health.',
  },
];

export async function GET() {
  const data = readSiteData() as any;
  const testimonials =
    Array.isArray(data.testimonials) && data.testimonials.length > 0 ? data.testimonials : DEFAULT_TESTIMONIALS;
  const googleReviewsUrl = data.settings?.googleReviewsUrl || 'https://maps.app.goo.gl/6QHhN3RUqsynaNKP7';
  return NextResponse.json({ testimonials, googleReviewsUrl });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    const list =
      Array.isArray(data.testimonials) && data.testimonials.length > 0 ? data.testimonials : [...DEFAULT_TESTIMONIALS];
    const item = {
      id: `rev-${Date.now()}`,
      name: String(body.name || '').trim(),
      rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
      source: String(body.source || 'Google Review').trim(),
      text: String(body.text || '').trim(),
    };
    if (!item.name || !item.text) {
      return NextResponse.json({ error: 'Name and review text are required' }, { status: 400 });
    }
    list.unshift(item);
    data.testimonials = list;
    writeSiteData(data);
    return NextResponse.json({ testimonial: item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to add testimonial' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  const data = readSiteData() as any;
  const list =
    Array.isArray(data.testimonials) && data.testimonials.length > 0 ? data.testimonials : [...DEFAULT_TESTIMONIALS];
  data.testimonials = list.filter((t: any) => t.id !== id);
  writeSiteData(data);
  return NextResponse.json({ deleted: id });
}
