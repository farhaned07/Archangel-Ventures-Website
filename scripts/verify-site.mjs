// Run: node scripts/verify-site.mjs https://<deployment>
import assert from 'node:assert/strict';
const base=process.argv[2]||'http://localhost:3000';
const routes=['/','/capabilities','/missions','/company','/book','/book/confirmed','/implementation-partners','/ai-transformation','/ai-transformation-partner-thailand','/ai-transformation-partner-bangkok','/th/ai-transformation-partner-thailand','/farhan-sabbir','/insights/ai-transformation-thailand-2026','/insights/what-is-an-ai-transformation-partner','/privacy'];
const pages=new Map();
for(const path of routes){const r=await fetch(new URL(path,base));assert.equal(r.status,200,path);const h=await r.text();pages.set(path,h);assert.equal((h.match(/<h1\b/g)||[]).length,1,path+': h1');assert.match(h,/<main[^>]*id="main-content"/);assert.match(h,/<title>[^<]+<\/title>/);assert.match(h,/<meta name="description" content="[^"]+"/);const c=h.match(/<link rel="canonical" href="([^"]+)"/);assert.ok(c,path);assert.equal(new URL(c[1]).pathname,path);if(path.startsWith('/book'))assert.match(h,/name="robots" content="noindex/);}
for(const [from,to] of [['/services','/capabilities'],['/work','/missions']]){const r=await fetch(new URL(from,base),{redirect:'manual'});assert.equal(r.status,308);assert.equal(new URL(r.headers.get('location'),base).pathname,to);}
for(const p of ['/capabilities/ap.html','/capabilities/sales.html','/capabilities/hanna.html','/robots.txt','/sitemap-ai.xml','/favicon.ico','/opengraph-image'])assert.equal((await fetch(new URL(p,base))).status,200,p);
const book=pages.get('/book');assert.match(book,/href="https:\/\/calendar\.google\.com[^"]+"[^>]*data-cta="calendar-booking"/);assert.match(book,/href="mailto:[^"]+"[^>]*data-cta="booking-email"/);
for(const fee of ['THB 80,000','THB 300,000–600,000','From THB 1.5M','THB 150,000/month'])assert.ok(book.includes(fee),fee);
const sitemap=await(await fetch(new URL('/sitemap.xml',base))).text();for(const p of ['/capabilities','/missions','/company'])assert.ok(sitemap.includes(p),p);
console.log(JSON.stringify({passed:true,routes:routes.length,checks:'HTTP, canonical, redirects, booking targets, fees, sitemap and demo assets'},null,2));
