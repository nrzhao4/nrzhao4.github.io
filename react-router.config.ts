import type { Config } from '@react-router/dev/config';

// GitHub Pages only serves files, so every page is rendered to HTML at build time.
export default {
  ssr: false,
  prerender: ['/', '/about', '/work', '/projects'],
} satisfies Config;
