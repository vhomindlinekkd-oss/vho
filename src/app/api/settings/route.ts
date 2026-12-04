import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

const DEFAULT_SETTINGS = {
  orgName: 'VARNADHAARA Health Organization',
  tagline: 'Ancient wisdom meets modern care. Eliminating health disparities in Kakinada through compassionate holistic healing.',
  whatsappNumber: '919030111973',
  email: 'contact@varnadhaara.org',
  address: 'Kakinada, Andhra Pradesh',
  facebookUrl: 'https://www.facebook.com/people/Varnna-Dhaara-Health-Organization/61582848609707/',
  instagramUrl: 'https://www.instagram.com/varnnadhaara/',
  youtubeUrl: 'https://www.youtube.com/@varnnadhaarahealthorganizatioi',
  heroTitle: 'Pioneering Geriatric Care',
  heroAccent: '& Holistic Healing.',
  heroDescription: 'Varnadhaara Health Organization offers specialized home nursing, dignified elderly care, and innovative holistic therapies in Kakinada.',
};

export async function GET() {
  const data = readSiteData();
  return NextResponse.json({ settings: { ...DEFAULT_SETTINGS, ...(data.settings || {}) } });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData();
    data.settings = { ...DEFAULT_SETTINGS, ...(data.settings || {}), ...body };
    writeSiteData(data);
    return NextResponse.json({ settings: data.settings });
  } catch {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 400 });
  }
}
