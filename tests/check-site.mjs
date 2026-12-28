// Checks every built page in dist/ for SEO and link problems.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ORIGIN = 'https://www.fenixhealthtech.com';
const errors = [];
const seen = { title: new Map(), description: new Map() };
const files = globSync('dist/**/*.html').map((f) => f.replaceAll('\\', '/'));
const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');

if (files.length === 0) errors.push('No pages found. Run the build first.');

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const path = file.replace(/^dist/, '').replace(/index\.html$/, '');
  const fail = (message) => errors.push(`${path}: ${message}`);
  const noindex = html.includes('name="robots" content="noindex"');

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(`expected one h1, found ${h1Count}`);

  const decode = (text = '') =>
    text
      .replaceAll('&amp;', '&')
      .replaceAll('&#38;', '&')
      .replaceAll('&#39;', "'");
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1]);
  const description = decode(
    html.match(/<meta name="description" content="(.*?)"/s)?.[1],
  );
  if (!title || title.length > 60) fail(`title length is ${title.length}`);
  if (!noindex && (description.length < 110 || description.length > 160)) {
    fail(`description length is ${description.length}`);
  }
  for (const [key, value] of Object.entries({ title, description })) {
    if (seen[key].has(value)) {
      fail(`${key} is the same as ${seen[key].get(value)}`);
    }
    seen[key].set(value, path);
  }

  const canonical = html.match(/<link rel="canonical" href="(.*?)"/)?.[1];
  if (!noindex && canonical !== ORIGIN + path) {
    fail(`canonical is ${canonical}`);
  }
  if (sitemap.includes(`<loc>${ORIGIN}${path}</loc>`) === noindex) {
    fail('sitemap and robots settings do not match');
  }

  for (const [, json] of html.matchAll(
    /<script type="application\/ld\+json">(.*?)<\/script>/gs,
  )) {
    try {
      JSON.parse(json);
    } catch {
      fail('invalid JSON-LD');
    }
  }

  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(=|\s|>)/.test(img)) fail('image without alt attribute');
  }

  for (const [, href] of html.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)) {
    const target = join('dist', href, href.endsWith('/') ? 'index.html' : '');
    if (!existsSync(target)) fail(`broken link ${href}`);
  }

  if (/lorem ipsum|TODO|\bTBC\b/i.test(html)) fail('placeholder text found');
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${files.length} pages checked, no problems found.`);
