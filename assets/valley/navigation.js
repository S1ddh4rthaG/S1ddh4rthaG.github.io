// Resize the original view as the reading column enters. The valley and
// lighting stay on one canvas, including when arriving via a direct link.
(() => {
  const work = document.querySelector('.work');
  const vista = document.querySelector('.vista');
  const bar = work.querySelector('.bar');
  const links = Array.from(bar.querySelectorAll('a'));
  const chapters = links.map(link => document.querySelector(link.hash));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const bend = document.querySelector('#fox-tagger');
  const between = (value, start, end) => {
    const u = Math.min(1, Math.max(0, (value - start) / Math.max(1, end - start)));
    return reduce.matches ? Number(u >= .5) : u * u * (3 - 2 * u);
  };
  let queued = false, active, previous;
  function sync() {
    queued = false;
    const distance = Math.max(1, innerWidth > 900 ? innerHeight * .29 : work.offsetTop * .6);
    const progress = Math.min(1, Math.max(0, scrollY / distance));
    const eased = reduce.matches ? Number(progress >= .5) : progress*progress*(3-2*progress);
    const edge = bar.getBoundingClientRect().bottom + innerHeight * .22;
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const at = node => node.getBoundingClientRect().top + scrollY;
    const barBottom = bar.getBoundingClientRect().bottom;
    const lastStop = Math.min(at(chapters[2]) - barBottom, document.documentElement.scrollHeight - innerHeight);
    // Settle the dissolve even if scrolling stops exactly between viewpoints.
    const bank = Number(bend.getBoundingClientRect().top < Math.min(edge, innerHeight * .55));
    // Keep a full sweep into the pond even when the final chapter is short.
    const start = Math.min(at(chapters[1]) - barBottom, lastStop - innerHeight * .85);
    const water = between(scrollY, start, lastStop);
    document.body.style.setProperty('--bank', bank);
    valleyClock.lookDown(bank, water);
    const index = end ? chapters.length - 1 :
      Math.max(0, chapters.filter(section => section.getBoundingClientRect().top <= edge).length - 1);
    if (index !== active) {
      links[active]?.removeAttribute('aria-current');
      links[index].setAttribute('aria-current','location');
      active = index;
    }
    if (previous !== eased) {
      document.body.style.setProperty('--read', eased);
      previous = eased;
    }
    if (innerWidth > 900) {
      const shift = Math.min(0, scrollY - innerHeight * .16);
      bar.style.setProperty('--slide', shift+'px');
    } else {
      vista.style.setProperty('--remaining', Math.max(0, vista.offsetHeight - scrollY) + 'px');
    }
  }
  function requestSync() {
    if (!queued) requestAnimationFrame(sync);
    queued = true;
  }
  document.body.classList.add('continuous');
  addEventListener('scroll', requestSync, {passive:true});
  addEventListener('resize', requestSync);
  addEventListener('pageshow', requestSync);
  reduce.addEventListener('change', requestSync);
  // Carry the current light into a project sketch without starting a second clock.
  document.querySelector('#projects').addEventListener('click', () => {
    try { sessionStorage.setItem('valley-light', document.body.dataset.light) } catch {}
  });
  sync();
})();
