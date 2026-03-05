import fs from 'fs';

const baseUrl = 'https://www.thoseguysprint.com';

// আপনার সাইটের যে পেজগুলোর লিঙ্ক সাইটম্যাপে রাখতে চান, সেগুলো এখানে দিন
const routes = [
  '/',
  '/portfolio',
  '/resources',
  '/services',
  '/contact',
  '/eta',
  '/lettermanjacket',
  '/bomberjacket',
  '/f1-jacket',
  '/softshell-jacket',
  '/puffer-jacket',
  '/baseball',
  '/basketball-jersey',
  '/soccer-jersey',
  '/football-jerseys',
  '/hockey-jerseys',
  '/staff-uniforms',
  '/softball-jerseys',
  '/lacrosse-jerseys',
  '/polos',
  '/shorts',
  '/hoodies',
  '/tshirts',
  
];

const generateSitemap = () => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map((route) => {
      return `
    <url>
      <loc>${baseUrl}${route}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>${route === '/' ? '1.0' : '0.8'}</priority>
    </url>`;
    })
    .join('')}
</urlset>
`;

  // public ফোল্ডারে sitemap.xml সেভ করবে
  fs.writeFileSync('public/sitemap.xml', sitemap.trim());
  console.log('✅ Sitemap generated successfully in public/sitemap.xml');
};

generateSitemap();