import type { Lang } from '../i18n';

/** Site path with the deploy base in front: url('/privacy/') → '/habit/privacy/'. */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

/** Page path in a language: VI lives at the root, EN under /en. */
export const pageUrl = (lang: Lang, page = '/') => url(lang === 'en' ? `/en${page}` : page);
