// Renders every route to static HTML after `vite build`, so search engines and
// AI crawlers receive full content without running JavaScript.
// Also regenerates sitemap.xml from the same route list.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE_URL = 'https://tamsut-law.co.il';

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, staticRoutes } = await import(
	pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

function page(url) {
	const { html, head, htmlAttributes } = render(url);
	let out = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
	if (htmlAttributes) out = out.replace(/<html[^>]*>/, `<html ${htmlAttributes}>`);
	return out;
}

for (const url of staticRoutes) {
	// Flat files (/about -> about.html): Netlify and most hosts serve /about
	// from about.html with no trailing-slash redirect, matching the canonical URLs.
	const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, `${url.slice(1)}.html`);
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, page(url));
	console.log('prerendered', url);
}

fs.writeFileSync(path.join(dist, '404.html'), page('/404-not-found'));
console.log('prerendered 404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes
	.map(
		(u) => `  <url>
    <loc>${SITE_URL}${u === '/' ? '/' : u}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u === '/' ? '1.0' : u === '/accessibility' ? '0.3' : u.startsWith('/articles/') ? '0.6' : '0.8'}</priority>
  </url>`
	)
	.join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml with', staticRoutes.length, 'urls');

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
