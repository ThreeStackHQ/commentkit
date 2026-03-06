import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard', '/sites', '/comments', '/moderation', '/settings', '/billing', '/api/'],
      },
    ],
    sitemap: 'https://commentkit.threestack.io/sitemap.xml',
  };
}
