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
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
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
