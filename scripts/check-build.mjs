import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { profile, projects, skills } from '../src/portfolio.js';

const root = new URL('../dist/', import.meta.url);
const file = (item) => new URL(item.replace(/^\//, ''), root);
const html = await readFile(file('index.html'), 'utf8');
assert.equal(projects.length, 6);
assert.equal(new Set(projects.map(({ id }) => id)).size, 6);
assert.equal(skills.length, 5);
assert.equal(new URL(profile.github).hostname, 'github.com');
assert.equal(new URL(profile.linkedin).hostname, 'www.linkedin.com');
assert.match(html, /rel="canonical" href="https:\/\/calvinhuynh\.dev\/"/);
for (const key of ['og:title', 'og:description', 'og:image', 'twitter:card']) assert.ok(html.includes(key));
const assets = ['Calvin-Huynh-Resume.pdf', 'social-preview.png', 'favicon.svg', 'robots.txt', 'sitemap.xml', 'images/calvin.jpg'];
for (const project of projects) {
  assert.ok(project.title && project.summary && project.details.length >= 2);
  if (project.media) {
    assert.ok(project.media.alt && project.media.caption);
    assets.push(project.media.src);
  }
  for (const { href } of project.links ?? []) {
    assert.ok(href !== '#');
    if (href.startsWith('/')) assets.push(href);
    else assert.equal(new URL(href).protocol, 'https:');
  }
}
for (const asset of assets) assert.ok((await stat(file(asset))).size > 0, asset);
const pdf = await readFile(file('Calvin-Huynh-Resume.pdf'));
assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
const social = await readFile(file('social-preview.png'));
assert.equal(social.readUInt32BE(16), 1200);
assert.equal(social.readUInt32BE(20), 630);
console.log(`Verified content structure, profile links, metadata and ${assets.length} required build assets.`);
