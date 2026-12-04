import fs from 'fs';
import path from 'path';

export interface SessionItem {
  id: string;
  title: string;
  month: string;
  day: string;
  year: string;
  time: string;
  location: string;
  category: string;
  link: string;
}

export interface InquiryItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  status: 'new' | 'contacted' | 'resolved';
  createdAt: string;
}

export interface SiteSettings {
  orgName: string;
  tagline: string;
  whatsappNumber: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
}

export interface SiteData {
  sessions: SessionItem[];
  inquiries: InquiryItem[];
  settings?: SiteSettings;
}

const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'site-data.json');

export function readSiteData(): SiteData {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw) as SiteData;
  } catch {
    return { sessions: [], inquiries: [] };
  }
}

export function writeSiteData(data: SiteData): void {
  const json = JSON.stringify(data, null, 2);
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, json, 'utf-8');
  } catch {
    // Ignore local write errors on read-only serverless filesystems
  }

  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  if (token && repo) {
    const branch = process.env.GITHUB_BRANCH || 'main';
    const apiUrl = `https://api.github.com/repos/${repo}/contents/src/data/site-data.json`;
    fetch(`${apiUrl}?ref=${branch}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((existing) =>
        fetch(apiUrl, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: 'Update site data from VHO Admin Panel',
            content: Buffer.from(json, 'utf-8').toString('base64'),
            sha: existing?.sha,
            branch,
          }),
        })
      )
      .catch(() => {});
  }
}
