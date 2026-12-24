// GitHub Pages serves 404.html for unknown addresses. React Router's fallback page
// loads the app there, which then shows the "page not found" route.
import { copyFile, writeFile } from 'node:fs/promises';

const out = new URL('../build/client/', import.meta.url);
await copyFile(new URL('__spa-fallback.html', out), new URL('404.html', out));
// Pages would otherwise skip files whose names start with an underscore.
await writeFile(new URL('.nojekyll', out), '');
