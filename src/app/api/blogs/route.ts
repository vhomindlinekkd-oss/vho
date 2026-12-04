import { NextResponse } from 'next/server';
import { readSiteData } from '@/lib/site-data';

export async function GET() {
  const data = readSiteData() as any;
  const bloggerUrl = (data.settings?.bloggerUrl || '').trim().replace(/\/+$/, '');
  if (!bloggerUrl) {
    return NextResponse.json({ posts: [], bloggerUrl: '' });
  }

  const apiKey = process.env.BLOGGER_API_KEY;
  if (apiKey) {
    try {
      const blogRes = await fetch(
        `https://www.googleapis.com/blogger/v3/blogs/byurl?url=${encodeURIComponent(bloggerUrl)}&key=${apiKey}`,
        { next: { revalidate: 300 } }
      );
      if (blogRes.ok) {
        const blog = await blogRes.json();
        const postsRes = await fetch(
          `https://www.googleapis.com/blogger/v3/blogs/${blog.id}/posts?key=${apiKey}&maxResults=12`,
          { next: { revalidate: 300 } }
        );
        if (postsRes.ok) {
          const postsJson = await postsRes.json();
          const posts = (postsJson.items || []).map((item: any) => ({
            id: item.id,
            title: item.title || 'Untitled Post',
            published: item.published || '',
            summary: (item.content || '').replace(/<[^>]*>/g, '').slice(0, 220),
            link: item.url || bloggerUrl,
          }));
          return NextResponse.json({ posts, bloggerUrl });
        }
      }
    } catch {
      // Fallback to RSS JSON feed below
    }
  }

  try {
    const feedUrl = `${bloggerUrl}/feeds/posts/default?alt=json&max-results=12`;
    const res = await fetch(feedUrl, { next: { revalidate: 300 } });
    if (!res.ok) {
      return NextResponse.json({ posts: [], bloggerUrl, error: 'Could not fetch Blogger feed' });
    }
    const json = await res.json();
    const entries = json?.feed?.entry || [];
    const posts = entries.map((entry: any) => {
      const altLink = (entry.link || []).find((l: any) => l.rel === 'alternate')?.href || bloggerUrl;
      return {
        id: entry.id?.$t || altLink,
        title: entry.title?.$t || 'Untitled Post',
        published: entry.published?.$t || '',
        summary: (entry.summary?.$t || entry.content?.$t || '').replace(/<[^>]*>/g, '').slice(0, 220),
        link: altLink,
      };
    });
    return NextResponse.json({ posts, bloggerUrl });
  } catch {
    return NextResponse.json({ posts: [], bloggerUrl, error: 'Failed to load Blogger posts' });
  }
}
