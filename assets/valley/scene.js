// One shared light source for the landscape and every visible illustration.
const valleyClock = (() => {
  const canvas = document.querySelector('.vista canvas');
  const controls = document.querySelector('.control');
  if (!canvas || !controls) return;
  controls.innerHTML = `
      <button class="day" aria-label="Daylight" title="Daylight"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg></button>
      <input type="range" min="0" max="1000" value="390" aria-label="Day to night" title="Drag to change the light">
      <button class="night" aria-label="Moonlight" title="Moonlight"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 15A9 9 0 0 1 9 4 9 9 0 1 0 20 15Z"/></svg></button>
      <button class="play" aria-label="Pause motion" title="Pause motion"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5v14m6-14v14"/></svg></button>`;
  const slider = controls.querySelector('input');
  const button = controls.querySelector('.play');
  const create = (width, height) => Object.assign(document.createElement('canvas'), {width, height});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const styles = getComputedStyle(document.documentElement);
  function milliseconds(name) {
    const value = styles.getPropertyValue(name).trim();
    return parseFloat(value) * (value.endsWith('ms') ? 1 : 1000);
  }
  const cycle = milliseconds('--cycle');
  const fade = milliseconds('--light-change');
  const interval = 1000 / parseFloat(styles.getPropertyValue('--fps'));
  const sky = new Image();
  let render, raf, visible = true, paused = reduced.matches, drag = false;
  let elapsed = 2, phase = .195, last = 0, transition = null;

  const subscribers = new Set();
  let current;
  let shore = 0, target = 0, depth = 0, targetDepth = 0;
  function paint() {
    const light = valleyLight(phase);
    current = { elapsed, phase, paused, ...light };
    if (visible && render) {
      const ratio = Math.min(1, canvas.clientWidth / canvas.clientHeight * 941 / 1672);
      render(elapsed, phase, ratio, light, shore*shore*(3-2*shore), depth);
    }
    for (const draw of subscribers) draw(current);
    const position = Math.min(phase, 1 - phase);
    if (!drag) slider.value = Math.round(position * 2000);
    const label = position < .14 ? 'Daylight' : position < .29 ? 'Twilight' : 'Moonlight';
    if (document.body.dataset.light !== label) {
      document.body.dataset.light = label;
      slider.setAttribute('aria-valuetext', label);
    }
  }
  function running() {
    return !document.hidden && ((visible && render) || subscribers.size || transition) && (!paused || transition);
  }
  function animate(now) {
    const moving = depth !== targetDepth || shore !== target;
    if (now - last >= (moving ? 1000 / 60 - 1 : interval)) {
      const dt = Math.min(100, now - last);
      last = now;
      if (!paused) {
        elapsed += dt / 1000;
        const step = dt / 980;
        shore = target ? Math.min(1, shore + step) : Math.max(0, shore - step);
        depth += (targetDepth - depth) * (1 - Math.exp(-dt / 135));
        if (Math.abs(depth - targetDepth) < .0005) depth = targetDepth;
      }
      if (transition) {
        const {start, from, to} = transition;
        const u = Math.min(1, (now - start) / fade);
        phase = from + (to - from) * u * u * (3 - 2 * u);
        if (u === 1) transition = null;
      } else if (!drag && !paused) {
        phase = (phase + dt / cycle) % 1;
      }
      paint();
    }
    if (running()) raf = requestAnimationFrame(animate);
  }
  function update() {
    cancelAnimationFrame(raf);
    if (paused) { shore = target; depth = targetDepth }
    paint();
    document.body.toggleAttribute('data-paused', paused);
    button.title = paused ? 'Play motion' : 'Pause motion';
    button.setAttribute('aria-label', button.title);
    button.querySelector('path').setAttribute('d', paused ? 'M7 4l12 8-12 8Z' : 'M9 5v14m6-14v14');
    if (running()) {
      last = performance.now();
      raf = requestAnimationFrame(animate);
    }
  }
  function go(to) {
    if (reduced.matches || paused || !fade) {
      transition = null;
      phase = to;
      paint();
      return;
    }
    transition = {from: phase, to, start: performance.now()};
    update();
  }
  controls.querySelector('.day').onclick = () => go(phase > .5 ? 1 : 0);
  controls.querySelector('.night').onclick = () => go(.5);
  button.onclick = () => { paused = !paused; transition = null; update() };
  slider.oninput = () => { transition = null; phase = Number(slider.value) / 2000; paint() };
  slider.onpointerdown = () => { drag = true; transition = null };
  addEventListener('pointerup', () => drag = false);
  addEventListener('pointercancel', () => drag = false);
  reduced.onchange = () => { paused = reduced.matches; transition = null; update() };
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() }).observe(canvas);
  new ResizeObserver(() => { if (visible) paint() }).observe(canvas);

  update();
  sky.onload = () => {
    canvas.width = 1248;
    canvas.height = 702;
    render = landscape(canvas, sky, create);
    update();
    canvas.classList.add("ready");
  };
  sky.src = new URL('sky.webp', document.currentScript.src);

  // Visible illustrations keep the same clock alive below the fold.
  return {
    get current() { return current },
    lookDown(amount, water) {
      if (target === amount && targetDepth === water) return;
      target = amount;
      targetDepth = water;
      if (paused || reduced.matches || !render) { shore = target; depth = water; paint() }
    },
    subscribe(draw) {
      subscribers.add(draw);
      update();
      return () => {
        subscribers.delete(draw);
        update();
      };
    }
  };
})();
