import { build } from 'vite';
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const prerenderDir = path.resolve('.prerender');
const englishMetadata = {
  description: 'Youngjae Shin’s portfolio. Co-founding Unboxers, operating consumer services, and building Rust workflow tools, data pipelines, and AI search systems.',
  'og:locale': 'en_US',
  'og:url': 'https://devshin.dev/en/',
  'og:title': 'Youngjae Shin · DevShin — Software Engineer',
  'og:description': 'Youngjae Shin builds consumer apps and internal systems, from backends and infrastructure to workflow automation and AI search.',
  'og:image:alt': 'DevShin, software engineer Youngjae Shin.',
  'twitter:title': 'Youngjae Shin · DevShin — Software Engineer',
  'twitter:description': 'Explore Youngjae Shin’s work across consumer apps and internal systems.',
};

try {
  await build();
  await build({ build: { ssr: 'src/prerender.jsx', outDir: prerenderDir, emptyOutDir: true } });
  const { render } = await import(pathToFileURL(path.join(prerenderDir, 'prerender.js')).href);
  const htmlPath = path.resolve('dist/index.html');
  const template = await readFile(htmlPath, 'utf8');
  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) throw new Error('Missing prerender root in index.html');
  const englishTemplate = template
    .replace('<html lang="ko">', '<html lang="en">')
    .replace(/<title>[^<]*<\/title>/, `<title>${englishMetadata['og:title']}</title>`)
    .replace('rel="canonical" href="https://devshin.dev/"', 'rel="canonical" href="https://devshin.dev/en/"')
    .replace(/(<meta (?:name|property)="([^"]+)" content=")([^"]*)(")/g,
      (tag, prefix, name, content, suffix) => Object.hasOwn(englishMetadata, name) ? `${prefix}${englishMetadata[name]}${suffix}` : tag
    );
  const englishDir = path.resolve('dist/en');
  await mkdir(englishDir, { recursive: true });
  await Promise.all([
    writeFile(htmlPath, template.replace(marker, () => `<div id="root">${render('ko')}</div>`)),
    writeFile(path.join(englishDir, 'index.html'), englishTemplate.replace(marker, () => `<div id="root">${render('en')}</div>`)),
  ]);
  console.log('Prerendered Korean and English portfolio pages');
} finally {
  await rm(prerenderDir, { recursive: true, force: true });
}
