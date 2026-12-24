import type { MetaDescriptor } from 'react-router';
import { site } from './site';

type PageMeta = { title?: string; description: string; path: string };

/** The title, description and link preview for one page. */
export function pageMeta({ title, description, path }: PageMeta): MetaDescriptor[] {
  const fullTitle = title
    ? `${title} | ${site.name}`
    : `${site.name} | Software engineer`;
  const url = `${site.url}${path}`;
  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: url },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:image', content: `${site.url}/share.jpg` },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
}
