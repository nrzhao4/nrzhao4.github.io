// Stops the site from going live while any page still shows a [Placeholder].
import { readFile } from 'node:fs/promises';

const pages = [
  'index.html',
  'about/index.html',
  'work/index.html',
  'projects/index.html',
];
let missing = 0;
for (const page of pages) {
  const html = await readFile(
    new URL(`../build/client/${page}`, import.meta.url),
    'utf8',
  );
  const visible = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
  const found = new Set(visible.match(/\[[A-Z][^\]<>]*\]/g));
  missing += found.size;
  for (const text of found) console.error(`${page}: ${text}`);
}
if (missing > 0) {
  console.error('\nReplace these placeholders in app/content before publishing.');
  process.exit(1);
}
console.log('No placeholders left.');
