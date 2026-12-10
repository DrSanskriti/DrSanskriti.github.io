import { useEffect } from 'react';
import { siteConfig } from '../config/site';
import { profile } from '../content/profile';
import { getPage, type RoutePath } from '../content/navigation';

function setMeta(selector: string, attribute: 'content' | 'href', value: string): void {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

/** Keeps the document title, description and canonical URL in sync with the current page. */
export function usePageMeta(path: RoutePath): void {
  useEffect(() => {
    const page = getPage(path);
    const title =
      path === '/'
        ? `${profile.name} — BAMS | Professional Portfolio`
        : `${page.title} | ${profile.name}`;
    const url = `${siteConfig.url}${path === '/' ? '/' : path}`;

    document.title = title;
    setMeta('meta[name="description"]', 'content', page.description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', page.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('link[rel="canonical"]', 'href', url);
  }, [path]);
}
