import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://varnadhaara.com';
  const routes = ['', '/about', '/team', '/services', '/events', '/news', '/contact'];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/news' || route === '/events' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
