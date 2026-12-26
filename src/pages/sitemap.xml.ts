/** Карта сайта для Google и Яндекса. Пустые виды съёмки в неё не попадают. */
import type { APIRoute } from 'astro';

import { categories } from '@/data/categories';
import { nav } from '@/data/site';
import { getShoots, shootUrl } from '@/lib/shoots';

export const GET: APIRoute = async ({ site }) => {
  const shoots = await getShoots();
  const filled = categories.filter((c) => shoots.some((s) => s.data.category === c.slug));
  const paths = [
    '/',
    ...nav.map((n) => n.href),
    ...filled.map((c) => `/${c.slug}/`),
    ...shoots.map(shootUrl),
  ];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
