/** Заявка: собирает сообщение из полей и открывает Telegram или Instagram. */
const form = document.querySelector<HTMLFormElement>('[data-request]');

if (form) {
  const kind = form.elements.namedItem('kind') as HTMLSelectElement;
  const date = form.elements.namedItem('date') as HTMLInputElement;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const dateLabel = form.querySelector<HTMLElement>('[data-date]')!;

  const wanted = new URLSearchParams(location.search).get('vid');
  if (wanted && [...kind.options].some((o) => o.value === wanted)) kind.value = wanted;

  // У сертификата нет ни вида съёмки, ни даты: их выберет тот, кому его подарят
  const isGift = () => kind.value === 'sertifikat';
  form.querySelector<HTMLElement>('[data-kind]')!.hidden = wanted === 'sertifikat';
  const swaps = [...form.querySelectorAll<HTMLElement>('[data-gift]')].map((el) => {
    const hint = el instanceof HTMLTextAreaElement;
    return { el, hint, usual: hint ? el.placeholder : (el.textContent ?? '') };
  });
  const update = () => {
    dateLabel.hidden = isGift();
    for (const { el, hint, usual } of swaps) {
      const text = isGift() ? (el.dataset.gift ?? usual) : usual;
      if (hint) (el as HTMLTextAreaElement).placeholder = text;
      else el.textContent = text;
    }
  };
  kind.addEventListener('change', update);
  update();

  const message = () => {
    const value = (name: string) => String(new FormData(form).get(name) ?? '').trim();
    const day = date.value.split('-').reverse().join('.');
    return [
      `Здравствуйте, Софа! Меня зовут ${value('name')}.`,
      `Хочу: ${kind.selectedOptions[0]?.text}`,
      !isGift() && `Дата: ${day || 'пока не знаю'}`,
      value('comment'),
      'Пишу с сайта',
    ]
      .filter(Boolean)
      .join('\n');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = message();
    if ((e.submitter as HTMLButtonElement | null)?.value === 'instagram') {
      // Instagram не принимает готовый текст, поэтому копируем его
      navigator.clipboard?.writeText(text).then(
        () =>
          (status.textContent = 'Текст заявки скопирован. Вставьте его в сообщение в Instagram.'),
        () => (status.textContent = `Скопируйте текст и отправьте в Instagram: ${text}`),
      );
      window.open(form.dataset.instagram, '_blank', 'noopener');
      return;
    }
    status.textContent = 'Открываю Telegram. Текст уже готов, останется нажать «Отправить».';
    window.open(`${form.dataset.telegram}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}
