/**
 * Кадры «Живой плёнки» на главной: поле film у съёмок (админка → съёмка → «Кадры для живой плёнки»).
 * Порядок: сначала по одному кадру от каждой съёмки, новые впереди, потом вторые кадры и так далее, —
 * так соседние кадры всегда из разных съёмок.
 */
import type { ImageMetadata } from 'astro';

import { getShoots, shootUrl } from '@/lib/shoots';

/** Меньше кадров не заполнят широкий экран, поэтому короткая лента повторяется. */
const MIN_FRAMES = 8;

export interface FilmFrame {
  image: ImageMetadata;
  alt: string;
  href: string;
  title: string;
}

export async function getFilmFrames(): Promise<FilmFrame[]> {
  const shoots = await getShoots();
  const rounds = Math.max(0, ...shoots.map((s) => s.data.film.length));

  const frames = Array.from({ length: rounds }, (_, round) =>
    shoots.flatMap((shoot): FilmFrame[] => {
      const image = shoot.data.film[round];
      if (!image) return [];
      const { title } = shoot.data;
      return [{ image, alt: `Фото со съёмки «${title}»`, href: shootUrl(shoot), title }];
    }),
  ).flat();

  if (frames.length === 0) return [];
  const repeats = Math.ceil(MIN_FRAMES / frames.length);
  return Array.from({ length: repeats }, () => frames).flat();
}
