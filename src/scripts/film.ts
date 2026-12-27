/**
 * Живая плёнка: загружает все её кадры, когда до блока осталось немного прокрутить.
 * Сама по себе «ленивая» загрузка внутри ленты срабатывает поздно, и кадры выплывали бы пустыми.
 */
const film = document.querySelector<HTMLElement>('[data-film]');

if (film) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      film.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
      observer.disconnect();
    },
    { rootMargin: '600px' },
  );
  observer.observe(film);
}
