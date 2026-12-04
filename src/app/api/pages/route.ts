import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

const DEFAULT_PAGES = {
  about: {
    title: 'About Varnadhaara Health Organization',
    subtitle: 'Compassion, Dignity & Holistic Healing in Kakinada',
    description: 'Led by Dr. Nandika Mahalakshmi Kumar, VHO is a registered NGO dedicated to geriatric care, home nursing, psychological consultancy, and holistic therapies.',
    imageUrl: '',
  },
  services: {
    title: 'Our Spectrum of Care',
    subtitle: 'Holistic & Clinical Therapies',
    description: 'From Geriatric Care and Home Nursing to Reiki, Sujok, Bach Flower Therapy, Yoga, and Psychotherapy.',
    imageUrl: '',
  },
  team: {
    title: 'Our Experts & Leadership',
    subtitle: 'Dedicated Healers & Specialists',
    description: 'Meet our multidisciplinary team of psychologists, geriatric care specialists, and holistic therapists.',
    imageUrl: '',
  },
  news: {
    title: 'Awareness Blogs & Updates',
    subtitle: 'Health Education & Community Stories',
    description: 'Articles, wellness guides, and updates from our community outreach programs in Kakinada.',
    imageUrl: '',
  },
  contact: {
    title: 'Contact & Session Booking',
    subtitle: 'We Are Here to Help',
    description: 'Reach out to schedule a consultation, home nursing visit, or holistic therapy session.',
    imageUrl: '',
  },
};

export async function GET() {
  const data = readSiteData() as any;
  return NextResponse.json({ pages: { ...DEFAULT_PAGES, ...(data.pages || {}) } });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    data.pages = { ...DEFAULT_PAGES, ...(data.pages || {}), ...body };
    writeSiteData(data);
    return NextResponse.json({ pages: data.pages });
  } catch {
    return NextResponse.json({ error: 'Failed to update pages' }, { status: 400 });
  }
}
