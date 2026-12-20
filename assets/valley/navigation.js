// Fade the landscape behind the text without changing the camera framing.
(() => {
  const vista = document.querySelector('.vista');
  const work = document.querySelector('.work');
  const header = document.querySelector('.topline');
  const links = Array.from(header.querySelectorAll('.tabs a[href^="#"]'));
  const chapters = links.map(link => document.querySelector(link.hash));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const bend = document.querySelector('#bnbcraft');
  const between = (value, start, end) => {
    const u = Math.min(1, Math.max(0, (value - start) / Math.max(1, end - start)));
    return reduce.matches ? Number(u >= .5) : u * u * (3 - 2 * u);
  };
  let queued=false, active, previous;
  function sync() {
    queued = false;
    const eased = between(scrollY, 0, vista.offsetHeight * .46);
    const barBottom = header.getBoundingClientRect().bottom;
    work.style.setProperty('--covered', Math.max(0,barBottom-work.getBoundingClientRect().top)+'px');
    const edge = barBottom + innerHeight * .22;
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const trailY = bend.getBoundingClientRect().top;
    const pondY = chapters[1].getBoundingClientRect().top;
    // Anchor the camera movement directly to the incoming heading.
    const travel = (y, landing) => between(-y, -(landing+.67)*innerHeight, -landing*innerHeight);
    valleyClock.lookDown(end ? 2 : travel(trailY, .83) + travel(pondY, .66));
    const index = scrollY < vista.offsetHeight * .38 ? -1 : end ? chapters.length - 1 :
      Math.max(0, chapters.filter(section => section.getBoundingClientRect().top <= edge).length - 1);
    if (index !== active) {
      links[active]?.removeAttribute('aria-current');
      links[index]?.setAttribute('aria-current','location');
      active = index;
    }
    if (previous !== eased) {
      document.body.style.setProperty('--read', eased);
      previous = eased;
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
