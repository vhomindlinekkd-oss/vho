import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getAdminSession } from '@/lib/admin-auth';

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated || session.role !== 'Super Admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    if (!file) {
      return NextResponse.json({ error: 'No favicon file provided' }, { status: 400 });
    }
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const isIco = file.name.toLowerCase().endsWith('.ico');
    if (isIco) {
      fs.writeFileSync(path.join(process.cwd(), 'public', 'favicon.ico'), buffer);
      fs.writeFileSync(path.join(process.cwd(), 'src', 'app', 'favicon.ico'), buffer);
    } else {
      fs.writeFileSync(path.join(process.cwd(), 'public', 'icon.png'), buffer);
      fs.writeFileSync(path.join(process.cwd(), 'public', 'apple-icon.png'), buffer);
    }
    return NextResponse.json({ updated: true, url: isIco ? '/favicon.ico' : '/icon.png' });
  } catch {
    return NextResponse.json({ error: 'Favicon update failed' }, { status: 500 });
  }
}
