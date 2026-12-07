import { NextResponse } from 'next/server';
import { readSiteDataAsync, writeSiteDataAsync } from '@/lib/site-data';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const DEFAULT_GALLERY = [
  { id: 'gal-hero-1', section: 'hero', caption: 'Slide 1: Pioneering Geriatric Care', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1127202414530368.webp' },
  { id: 'gal-hero-2', section: 'hero', caption: 'Slide 2: Reiki & Holistic Therapy', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/11272024160008RT.webp' },
  { id: 'gal-hero-3', section: 'hero', caption: 'Slide 3: Community Health Camp', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1128202412331667.webp' },
  { id: 'gal-1', section: 'gallery', caption: 'Visual Diary 1: Health Workshop', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795592710/12232025141200v3.webp' },
  { id: 'gal-2', section: 'gallery', caption: 'Visual Diary 2: Community Care', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795592711/11282024123052ty.webp' },
  { id: 'gal-3', section: 'gallery', caption: 'Visual Diary 3: VHO Outreach', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795592711/11282024121209op.webp' },
  { id: 'gal-4', section: 'gallery', caption: 'Visual Diary 4: Holistic Session', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795592710/11272024145200IO.webp' },
  { id: 'gal-5', section: 'gallery', caption: 'VHO Community Group', imageUrl: 'https://res.cloudinary.com/sts56red/image/upload/v1795603318/WhatsApp_Image_2026-10-27_at_15.23.47_1.jpg' },
  { id: 'gal-founder', section: 'gallery', caption: 'Founder: Dr. Nandika Mahalakshmi Kumar', imageUrl: 'https://framerusercontent.com/images/fKR4OcLvOM0WJVGrZgu6peYS9U.png?scale-down-to=1024&width=2480&height=3508' },
  { id: 'gal-logo', section: 'gallery', caption: 'VHO Organization Logo', imageUrl: 'https://framerusercontent.com/images/Ha1gL06c5HabEEdIESUpJA3tw.png?width=400&height=350' },
];

export async function GET() {
  const data = (await readSiteDataAsync()) as any;
  const gallery = Array.isArray(data.gallery) ? data.gallery : DEFAULT_GALLERY;
  return NextResponse.json({ gallery }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = (await readSiteDataAsync()) as any;
    const gallery = Array.isArray(data.gallery) && data.gallery.length > 0 ? data.gallery : [...DEFAULT_GALLERY];
    const item = {
      id: `gal-${Date.now()}`,
      section: body.section === 'hero' ? 'hero' : 'gallery',
      caption: String(body.caption || 'VHO Event').trim(),
      imageUrl: String(body.imageUrl || '').trim(),
    };
    if (!item.imageUrl) {
      return NextResponse.json({ error: 'Image URL is required' }, { status: 400 });
    }
    gallery.push(item);
    data.gallery = gallery;
    await writeSiteDataAsync(data);
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to add image' }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = (await readSiteDataAsync()) as any;
    const gallery = Array.isArray(data.gallery) ? data.gallery : [...DEFAULT_GALLERY];
    const idx = gallery.findIndex((g: any) => g.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    gallery[idx] = { ...gallery[idx], ...body };
    data.gallery = gallery;
    await writeSiteDataAsync(data);
    return NextResponse.json({ item: gallery[idx] });
  } catch {
    return NextResponse.json({ error: 'Failed to update image' }, { status: 400 });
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
  const data = (await readSiteDataAsync()) as any;
  const gallery = Array.isArray(data.gallery) ? data.gallery : [...DEFAULT_GALLERY];
  data.gallery = gallery.filter((g: any) => g.id !== id);
  await writeSiteDataAsync(data);
  return NextResponse.json({ deleted: id });
}
