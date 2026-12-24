import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const src = path.join(distDir, 'sitemap-0.xml');
const dest = path.join(distDir, 'sitemap.xml');

if (fs.existsSync(src)) {
  fs.copyFileSync(src, dest);
  console.log('Copied dist/sitemap-0.xml -> dist/sitemap.xml');
}
