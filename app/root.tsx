import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import '@fontsource-variable/inter-tight/wght.css';
import interTight from '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2?url';
import { CrayonFilter } from '~/components/crayon/crayon';
import { SiteNav } from '~/components/site-nav/site-nav';
import '~/styles/tokens.css';
import '~/styles/global.css';

export const links = () => [
  {
    rel: 'preload',
    href: interTight,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous' as const,
  },
  // The PNG is for browsers that do not support an SVG icon.
  { rel: 'icon', href: '/icon.png', type: 'image/png', sizes: '96x96' },
  { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <CrayonFilter />
      <SiteNav />
      <Outlet />
    </>
  );
}

/** Shown while the app loads on an address that has no page of its own (404.html). */
export function HydrateFallback() {
  return <main id="content" />;
}
