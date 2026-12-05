
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Newspaper, 
  Clock, 
  RefreshCw, 
  ChevronRight, 
  ExternalLink,
  Calendar as CalendarIcon,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Google API Configuration
const GOOGLE_API_KEY = 'AIzaSyDmOWTD41TZo84LeVpktvyaBqMvE2BxCXM';
// NOTE: Replace this ID with the official VHO Blogger ID for production synchronization
const BLOG_ID = '3190875643521098765'; 

const MOCK_POSTS = [
  {
    id: 'mock-1',
    title: 'Holistic Health Awareness Campaign 2024',
    published: '12 February 2024',
    url: 'https://www.youtube.com/@varnnadhaarahealthorganizatioi',
    snippet: 'VHO conducted a major health awareness campaign in Kakinada, focusing on the benefits of integrated holistic healing and geriatric care for the local community.',
    thumbnail: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1128202412331667.webp',
    author: 'VHO Admin',
    commentCount: 12
  },
  {
    id: 'mock-2',
    title: 'New Geriatric Care Initiatives Launched',
    published: '28 January 2024',
    url: 'https://www.youtube.com/@varnnadhaarahealthorganizatioi',
    snippet: 'We are expanding our geriatric home nursing services across East Godavari. Our team of specialized nurses is now equipped with advanced mobile health monitoring tools.',
    thumbnail: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1127202414530368.webp',
    author: 'Dr. Nandika',
    commentCount: 8
  },
  {
    id: 'mock-3',
    title: 'Understanding Bach Flower Remedies',
    published: '15 January 2024',
    url: 'https://www.youtube.com/@varnnadhaarahealthorganizatioi',
    snippet: 'A deep dive into how Bach Flower Therapy can help manage modern-day stress and anxiety. Dr. Mahalakshmi explains the emotional balancing power of these natural essences.',
    thumbnail: 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/11272024160008RT.webp',
    author: 'Medical Team',
    commentCount: 15
  }
];

export default function NewsPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const loadBloggerJsonp = (blogUrl: string) =>
    new Promise<any[]>((resolve) => {
      const cbName = `__vhoBloggerCb_${Date.now()}`;
      const script = document.createElement('script');
      const timer = setTimeout(() => {
        delete (window as any)[cbName];
        script.remove();
        resolve([]);
      }, 6000);
      (window as any)[cbName] = (json: any) => {
        clearTimeout(timer);
        delete (window as any)[cbName];
        script.remove();
        const entries = json?.feed?.entry || [];
        resolve(
          entries.map((entry: any) => {
            const altLink = (entry.link || []).find((l: any) => l.rel === 'alternate')?.href || blogUrl;
            const contentHtml = entry.content?.$t || entry.summary?.$t || '';
            const imgMatch = contentHtml.match(/<img[^>]+src="([^">]+)"/);
            return {
              id: entry.id?.$t || altLink,
              title: entry.title?.$t || 'Untitled Post',
              published: entry.published?.$t
                ? new Date(entry.published.$t).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                : '',
              url: altLink,
              snippet: contentHtml.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200),
              thumbnail: imgMatch ? imgMatch[1] : 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1128202412331667.webp',
              author: entry.author?.[0]?.name?.$t || 'VHO Blogger',
              commentCount: 0,
            };
          })
        );
      };
      script.src = `${blogUrl.replace(/\/+$/, '')}/feeds/posts/default?alt=json-in-script&max-results=12&_=${Date.now()}&callback=${cbName}`;
      script.onerror = () => {
        clearTimeout(timer);
        delete (window as any)[cbName];
        script.remove();
        resolve([]);
      };
      document.body.appendChild(script);
    });

  const fetchBlogPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    let blogUrl = 'https://vhomindlinekkd.blogspot.com';
    const combined: any[] = [];
    try {
      const response = await fetch('/api/blogs', { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        if (data.bloggerUrl) blogUrl = data.bloggerUrl;
        if (Array.isArray(data.posts) && data.posts.length > 0) {
          combined.push(
            ...data.posts.map((p: any) => ({
              id: p.id,
              title: p.title,
              published: p.published ? new Date(p.published).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
              url: p.link,
              snippet: p.summary,
              thumbnail: p.thumbnail || 'https://res.cloudinary.com/sts56red/image/upload/v1795592712/1128202412331667.webp',
              author: 'VHO Admin',
              commentCount: 0,
            }))
          );
        }
      }
      if (combined.length === 0) {
        const jsonpPosts = await loadBloggerJsonp(blogUrl);
        combined.push(...jsonpPosts);
      }
      setPosts(combined);
    } catch {
      const jsonpPosts = await loadBloggerJsonp(blogUrl);
      setPosts(jsonpPosts);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    fetchBlogPosts();
    window.scrollTo(0, 0);
  }, [fetchBlogPosts]);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 md:py-20 flex-1">
        <div className="max-w-6xl mx-auto">
          
          <header className="mb-16 text-center lg:text-left flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex p-3 rounded-2xl bg-primary/10 mb-6">
                <Newspaper className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tight mb-4">
                Campaigns & Insights
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
                Documenting our impact on mental health, community awareness, and holistic empowerment.
              </p>
            </div>
            
            <div className="flex justify-center lg:justify-end">
              <Button 
                variant="outline" 
                onClick={fetchBlogPosts} 
                disabled={loading}
                className="rounded-full border-primary/20 text-primary h-12 px-6 font-bold uppercase tracking-widest gap-2 shadow-sm hover:bg-primary/5 transition-all"
              >
                <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
                {loading ? 'Syncing...' : 'Refresh Feed'}
              </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading && posts.length === 0 ? (
              [1, 2, 3].map((i) => (
                <Card key={i} className="border-none shadow-lg animate-pulse h-[500px] rounded-[2.5rem] bg-muted/20" />
              ))
            ) : posts.length > 0 ? (
              posts.map((post) => (
                <Card 
                  key={post.id} 
                  className="group border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-primary/5"
                >
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <Image 
                      src={post.thumbnail} 
                      alt={post.title} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  <CardContent className="p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-4 mb-4 text-[12px] font-black uppercase tracking-widest text-muted-foreground">
                      <div className="flex items-center gap-1.5"><CalendarIcon className="h-3.5 w-3.5 text-accent" /> {post.published}</div>
                      <div className="flex items-center gap-1.5"><MessageSquare className="h-3.5 w-3.5 text-accent" /> {post.commentCount}</div>
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-black text-primary uppercase tracking-tighter mb-4 leading-tight group-hover:text-accent transition-colors line-clamp-2 text-left">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-[15px] font-medium leading-relaxed mb-8 line-clamp-3 text-left">
                      {post.snippet}
                    </p>
                    
                    <div className="mt-auto">
                      <Link href={post.url} target="_blank" className="block">
                        <Button className="w-full bg-primary hover:bg-primary/90 text-white font-black rounded-full h-12 uppercase tracking-widest shadow-md transition-all active:scale-95">
                          Read Full Article <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-primary/10">
                <Clock className="h-12 w-12 text-primary/20 mx-auto mb-6" />
                <h2 className="text-2xl font-black text-primary mb-2 uppercase">No Posts Found</h2>
                <p className="text-muted-foreground font-medium">Check back soon for new updates and health campaigns.</p>
              </div>
            )}
          </div>

          <section className="mt-24 p-12 md:p-20 rounded-[3rem] bg-primary text-primary-foreground text-center shadow-2xl relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto space-y-8">
              <h2 className="text-white text-3xl md:text-5xl font-black uppercase tracking-tighter">Follow Our Journey</h2>
              <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed">
                Stay connected with Varnadhaara Health Organization. Subscribe to our digital channels for daily holistic health tips and community empowerment updates.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="https://www.youtube.com/@varnnadhaarahealthorganizatioi" target="_blank">
                  <Button variant="secondary" size="lg" className="rounded-full font-black px-12 gap-2 h-16 uppercase tracking-widest text-lg shadow-xl hover:scale-105 transition-transform">
                    VHO YouTube Channel <ExternalLink className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
            <Newspaper className="absolute -right-16 -bottom-16 h-80 w-80 text-white/5 rotate-12 pointer-events-none" />
          </section>
        </div>
      </main>
    </div>
  );
}
