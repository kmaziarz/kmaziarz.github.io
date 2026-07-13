import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const outputPath = new URL('../dist/index.html', import.meta.url);
const serverOutputPath = new URL('../dist-ssr', import.meta.url);
const template = await readFile(outputPath, 'utf8');
const appHtml = render();

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Could not find the root element in the production HTML.');
}

const html = template.replace(
  '<div id="root"></div>',
  `<div id="root">${appHtml}</div>`,
);

await writeFile(outputPath, html);
await rm(serverOutputPath, { recursive: true, force: true });