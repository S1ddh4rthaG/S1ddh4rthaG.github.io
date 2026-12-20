(() => {
  const dialog = document.querySelector('.proof-view');
  if (!dialog?.showModal) return;
  let cards = [];
  const [close, previous, next] = dialog.querySelectorAll('button');
  const image = dialog.querySelector('img');
  const source = dialog.querySelector('.proof-source');
  let index = 0;
  function show(position) {
    index = (position + cards.length) % cards.length;
    const card = cards[index];
    const title = card.querySelector('strong').textContent;
    const detail = card.lastElementChild.textContent;
    dialog.querySelector('#proof-title').textContent = title;
    dialog.querySelector('#proof-detail').textContent = detail;
    dialog.querySelector('.proof-count').textContent = (index + 1) + ' / ' + cards.length;
    dialog.querySelector('.proof-full').href = card.href;
    source.hidden = !card.dataset.source;
    if (!source.hidden) source.href = card.dataset.source;
    image.parentElement.classList.toggle('paper-photo', !!card.querySelector('.paper-photo'));
    image.alt = title + ' — ' + detail;
    image.src = card.href;
  }
  document.querySelectorAll('.proofs a').forEach(card => {
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      cards = [...card.closest('.proofs').querySelectorAll('a')];
      previous.hidden = next.hidden = dialog.querySelector('.proof-count').hidden = cards.length === 1;
      show(cards.indexOf(card));
      dialog.showModal();
    });
  });
  previous.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  close.onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
})();
