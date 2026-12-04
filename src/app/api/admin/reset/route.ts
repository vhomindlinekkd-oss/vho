import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getAdminSession } from '@/lib/admin-auth';

const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'site-data.json');
const PREV_DATA_FILE = path.join(process.cwd(), 'src', 'data', 'site-data.prev.json');

export async function POST() {
  const session = await getAdminSession();
  if (!session.authenticated || session.role !== 'Super Admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  try {
    if (fs.existsSync(PREV_DATA_FILE)) {
      const prev = fs.readFileSync(PREV_DATA_FILE, 'utf-8');
      const curr = fs.existsSync(DATA_FILE) ? fs.readFileSync(DATA_FILE, 'utf-8') : prev;
      fs.writeFileSync(DATA_FILE, prev, 'utf-8');
      fs.writeFileSync(PREV_DATA_FILE, curr, 'utf-8');
      return NextResponse.json({ restored: 'previous' });
    }
    return NextResponse.json({ restored: 'none', message: 'No previous snapshot available yet.' });
  } catch {
    return NextResponse.json({ error: 'Reset failed' }, { status: 500 });
  }
}
