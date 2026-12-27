/**
 * Страница «Цены»: тексты по JSON-файлу на блок (админка → «Страница „Цены“»).
 * Пропуски «___» — места, которые нужно заполнить реальными данными.
 */
import extras from './extras.json';
import faq from './faq.json';
import included from './included.json';
import intro from './intro.json';
import packages from './packages.json';

/** Пакет для вида съёмки. Своего нет — «Индивидуальная съёмка» (пакет без вида). */
export const getPackage = (category: string) =>
  packages.items.find((p) => p.category === category) ?? packages.items.find((p) => !p.category);

export { extras, faq, included, intro, packages };
