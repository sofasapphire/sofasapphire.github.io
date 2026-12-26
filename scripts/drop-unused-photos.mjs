/**
 * После сборки убирает из dist/_astro фото, на которые не ссылается ни одна страница.
 *
 * Astro кладёт в сборку оригиналы JPG рядом с готовыми webp, хотя сайт их не показывает.
 * Это сотни мегабайт, а у GitHub Pages лимит 1 ГБ на сайт. Фото в src/ не затрагиваются.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PHOTO_RE = /\.(jpe?g|png|webp|avif)$/i;
const TEXT_RE = /\.(html|css|js|mjs|xml|json)$/i;

/** @type {import('astro').AstroIntegration} */
export const dropUnusedPhotos = {
  name: 'drop-unused-photos',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const files = await fs.readdir(root, { recursive: true });
      const texts = await Promise.all(
        files.filter((f) => TEXT_RE.test(f)).map((f) => fs.readFile(path.join(root, f), 'utf8')),
      );
      const used = new Set(texts.join('\n').match(/[\w.~-]+\.(?:jpe?g|png|webp|avif)/gi));

      let count = 0;
      let bytes = 0;
      for (const file of files) {
        if (!file.startsWith(`_astro${path.sep}`) || !PHOTO_RE.test(file)) continue;
        if (used.has(path.basename(file))) continue;
        const full = path.join(root, file);
        bytes += (await fs.stat(full)).size;
        await fs.rm(full);
        count += 1;
      }
      logger.info(`убрано лишних фото: ${count} (${Math.round(bytes / 1e6)} МБ)`);
    },
  },
};
