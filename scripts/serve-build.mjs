// Serves build/client the way GitHub Pages does, so local checks match the live site.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../build/client/', import.meta.url));
const port = Number(process.env.PORT ?? 4173);
const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.txt': 'text/plain',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const isFile = async (path) => (await stat(path).catch(() => null))?.isFile() ?? false;

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const path = join(root, normalize(decodeURIComponent(pathname)));
  const isPage = !extname(path);
  if (isPage && !pathname.endsWith('/') && (await isFile(join(path, 'index.html')))) {
    response.writeHead(301, { Location: `${pathname}/` }).end();
    return;
  }
  const wanted = isPage ? join(path, 'index.html') : path;
  const found = path.startsWith(root) && (await isFile(wanted));
  const file = found ? wanted : join(root, '404.html');
  response.writeHead(found ? 200 : 404, {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream',
  });
  createReadStream(file).pipe(response);
}).listen(port, () => {
  console.log(`Site ready at http://localhost:${port}`);
});
