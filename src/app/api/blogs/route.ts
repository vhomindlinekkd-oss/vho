import { NextResponse } from 'next/server';
import { readSiteData, writeSiteData } from '@/lib/site-data';
import { getAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const data = readSiteData() as any;
  const customPosts = Array.isArray(data.blogs) ? data.blogs : [];
  const bloggerUrl = (data.settings?.bloggerUrl || 'https://vhomindlinekkd.blogspot.com').trim().replace(/\/+$/, '');
  if (!bloggerUrl) {
    return NextResponse.json({ posts: customPosts, customPosts, bloggerUrl: '' }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  }

  let remotePosts: any[] = [];
  const apiKey = process.env.BLOGGER_API_KEY;
  if (apiKey) {
    try {
      const blogRes = await fetch(
        `https://www.googleapis.com/blogger/v3/blogs/byurl?url=${encodeURIComponent(bloggerUrl)}&key=${apiKey}`,
        { cache: 'no-store' }
      );
      if (blogRes.ok) {
        const blog = await blogRes.json();
        const postsRes = await fetch(
          `https://www.googleapis.com/blogger/v3/blogs/${blog.id}/posts?key=${apiKey}&maxResults=12`,
          { cache: 'no-store' }
        );
        if (postsRes.ok) {
          const postsJson = await postsRes.json();
          remotePosts = (postsJson.items || []).map((item: any) => ({
            id: item.id,
            title: item.title || 'Untitled Post',
            published: item.published || '',
            summary: (item.content || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220),
            link: item.url || bloggerUrl,
          }));
        }
      }
    } catch {
      // Fallback to RSS JSON feed below
    }
  }

  if (remotePosts.length === 0) {
    try {
      const feedUrl = `${bloggerUrl}/feeds/posts/default?alt=json&max-results=12&_=${Date.now()}`;
      const res = await fetch(feedUrl, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        const entries = json?.feed?.entry || [];
        remotePosts = entries.map((entry: any) => {
          const altLink = (entry.link || []).find((l: any) => l.rel === 'alternate')?.href || bloggerUrl;
          return {
            id: entry.id?.$t || altLink,
            title: entry.title?.$t || 'Untitled Post',
            published: entry.published?.$t || '',
            summary: (entry.summary?.$t || entry.content?.$t || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220),
            link: altLink,
          };
        });
      }
    } catch {
      // Ignore network errors
    }
  }

  const posts = [...customPosts, ...remotePosts];
  return NextResponse.json({ posts, customPosts, bloggerUrl }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    const blogs = Array.isArray(data.blogs) ? data.blogs : [];
    const post = {
      id: `blog-${Date.now()}`,
      title: String(body.title || '').trim(),
      summary: String(body.summary || '').trim(),
      link: String(body.link || data.settings?.bloggerUrl || 'https://vhomindlinekkd.blogspot.com').trim(),
      thumbnail: String(body.thumbnail || '').trim(),
      published: new Date().toISOString(),
    };
    if (!post.title) {
      return NextResponse.json({ error: 'Blog title is required' }, { status: 400 });
    }
    blogs.unshift(post);
    data.blogs = blogs;
    writeSiteData(data);
    return NextResponse.json({ post }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create blog post' }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const data = readSiteData() as any;
    const blogs = Array.isArray(data.blogs) ? data.blogs : [];
    const idx = blogs.findIndex((b: any) => b.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }
    blogs[idx] = { ...blogs[idx], ...body };
    data.blogs = blogs;
    writeSiteData(data);
    return NextResponse.json({ post: blogs[idx] });
  } catch {
    return NextResponse.json({ error: 'Failed to update blog post' }, { status: 400 });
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
    return NextResponse.json({ error: 'Missing blog id' }, { status: 400 });
  }
  const data = readSiteData() as any;
  data.blogs = (Array.isArray(data.blogs) ? data.blogs : []).filter((b: any) => b.id !== id);
  writeSiteData(data);
  return NextResponse.json({ deleted: id });
}
