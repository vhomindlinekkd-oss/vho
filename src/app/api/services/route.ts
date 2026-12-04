import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

const DEFAULT_SERVICES = [
  { id: 'srv-1', title: 'Geriatric Care', category: 'Elderly Excellence', description: 'Specialized dignified care, mobility support, and daily wellness monitoring for senior citizens.', imageUrl: '' },
  { id: 'srv-2', title: 'Home & Old Age Care', category: 'Home Nursing', description: 'Compassionate in-home nursing, post-hospitalization recovery, and assisted living support.', imageUrl: '' },
  { id: 'srv-3', title: 'Reiki Healing', category: 'Holistic Therapy', description: 'Energy balancing and stress relief through traditional Usui Reiki healing.', imageUrl: '' },
  { id: 'srv-4', title: 'Prosperity Reiki', category: 'Holistic Therapy', description: 'Targeted energy alignment for emotional clarity, abundance, and inner peace.', imageUrl: '' },
  { id: 'srv-5', title: 'Sujok Therapy', category: 'Holistic Therapy', description: 'Acupressure and seed therapy on hands and feet for natural pain and stress management.', imageUrl: '' },
  { id: 'srv-6', title: 'Bach Flower Therapy', category: 'Emotional Wellness', description: 'Gentle natural flower essences to restore emotional balance and mental calm.', imageUrl: '' },
  { id: 'srv-7', title: 'Yoga Therapy', category: 'Mind & Body', description: 'Therapeutic postures, pranayama, and guided relaxation tailored to individual health needs.', imageUrl: '' },
  { id: 'srv-8', title: 'Psychotherapy', category: 'Psychological Consultancy', description: 'Professional counseling and evidence-based psychological support for individuals and families.', imageUrl: '' },
  { id: 'srv-9', title: 'NLP Training', category: 'Mindset & Growth', description: 'Neuro-Linguistic Programming techniques for overcoming limiting beliefs and building resilience.', imageUrl: '' },
  { id: 'srv-10', title: 'Gratitude Therapy', category: 'Emotional Wellness', description: 'Structured gratitude practices to improve mental well-being and positive outlook.', imageUrl: '' },
  { id: 'srv-11', title: 'Womb School', category: 'Maternal Wellness', description: 'Holistic prenatal guidance, mindfulness, and emotional support for expectant mothers.', imageUrl: '' },
  { id: 'srv-12', title: 'School Counselling', category: 'Youth Support', description: 'Academic stress management, behavioral guidance, and emotional support for students.', imageUrl: '' },
];

export async function GET() {
  const data = readSiteData() as any;
  const services = Array.isArray(data.services) && data.services.length > 0 ? data.services : DEFAULT_SERVICES;
  return NextResponse.json({ services });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    const services = Array.isArray(data.services) && data.services.length > 0 ? data.services : [...DEFAULT_SERVICES];
    const item = {
      id: `srv-${Date.now()}`,
      title: String(body.title || '').trim(),
      category: String(body.category || 'Holistic Therapy').trim(),
      description: String(body.description || '').trim(),
      imageUrl: String(body.imageUrl || '').trim(),
    };
    if (!item.title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }
    services.push(item);
    data.services = services;
    writeSiteData(data);
    return NextResponse.json({ service: item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to add service' }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    const services = Array.isArray(data.services) && data.services.length > 0 ? data.services : [...DEFAULT_SERVICES];
    const idx = services.findIndex((s: any) => s.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }
    services[idx] = { ...services[idx], ...body };
    data.services = services;
    writeSiteData(data);
    return NextResponse.json({ service: services[idx] });
  } catch {
    return NextResponse.json({ error: 'Failed to update service' }, { status: 400 });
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
  const services = Array.isArray(data.services) && data.services.length > 0 ? data.services : [...DEFAULT_SERVICES];
  data.services = services.filter((s: any) => s.id !== id);
  writeSiteData(data);
  return NextResponse.json({ deleted: id });
}
