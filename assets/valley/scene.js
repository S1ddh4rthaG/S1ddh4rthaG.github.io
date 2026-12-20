// A single exposure and film clock along the descent.
const valleyClock = (() => {
  const canvas = document.querySelector('.vista canvas');
  const base = document.currentScript.src;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const create = (width,height) => Object.assign(document.createElement('canvas'),{width,height});
  const cycle = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cycle')) || 84;
  let paused=false;
  let render, elapsed=0, phase=.126, stage=0, goal=0, last=0, raf=0;
  let velocity=0,walking=0, visible=true, paw, trail, ready=false;
  function asset(file, loaded) {
    const image = new Image();
    image.decoding='async';
    image.onload=()=>loaded(image);
    image.src=new URL(file,base);
  }
  function paint() {
    if (!render || !visible) return;
    const light=valleyLight(phase);
    const ratio=Math.min(1,canvas.clientWidth/canvas.clientHeight*941/1672);
    const label=light.night>.5?'Moonlight':light.twilight>.5?'Twilight':'Daylight';
    if(document.body.dataset.light!==label) document.body.dataset.light=label;
    render(elapsed,phase,ratio,light,stage,walking,trail,paw);
  }
  function tick(now) {
    raf=0;
    const dt=Math.min(80,now-last);
    if(dt>=(stage!==goal?15:31)){
      last=now;
      elapsed+=dt/1000;
      phase=(phase+dt/(1000*cycle))%1;
      if(ready){
        const delta=goal-stage;
        // Critically damped tracking, with a speed limit for long anchor jumps.
        const seconds=dt/1000, rate=12, decay=Math.exp(-rate*seconds);
        const error=Math.max(-.31,Math.min(.31,delta));
        const slope=velocity-rate*error;
        stage=Math.min(2,Math.max(0,stage+error-(error-slope*seconds)*decay));
        velocity=(velocity-rate*slope*seconds)*decay;
        if(Math.abs(goal-stage)<.0002 && Math.abs(velocity)<.003){
          stage=goal;velocity=0;
        }
        if(stage===0) walking=0;
        else if(stage>.48 && stage<1.44) walking=Math.min(14,walking+dt/1000);
      }
      paint();
    }
    schedule();
  }
  function schedule() {
    if(visible && render && !document.hidden && !reduced.matches && !paused && !raf)
      raf=requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(raf);
    raf=0;
    last=performance.now();
    if(ready && (reduced.matches || paused)) { stage=goal;velocity=0; }
    document.body.toggleAttribute('data-paused',reduced.matches || paused);
    paint();
    schedule();
  }
  const motion=document.querySelector('.motion-toggle');
  motion.addEventListener('click',()=>{
    paused=!paused;
    motion.textContent=paused?'resume motion':'pause motion';
    refresh();
  });
  function preference(){
    motion.hidden=reduced.matches;
    refresh();
  }
  motion.hidden=reduced.matches;
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(canvas);
  new ResizeObserver(refresh).observe(canvas);
  reduced.addEventListener('change',preference);
  document.addEventListener('visibilitychange',refresh);
  asset('valley.webp',photo=>asset('ridge.webp',ledge=>{
    canvas.width=1248;
    canvas.height=702;
    render=landscape(canvas,photo,create,ledge);
    refresh();
    canvas.classList.add('ready');
    asset('trail.webp',image=>{
      asset('walk.webp',walker=>{
        trail=valleyTrail(image,create,walker);
        ready=true;
        stage=goal;
        if(reduced.matches) walking=5;
        refresh();
      });
    });
    asset('pounce.webp',image=>{paw=image;refresh()});
  }));
  return {
    lookDown(next) {
      if(goal===next)return;
      goal=next;
      if(ready && (paused || reduced.matches)){
        stage=goal;
        paint();
      }
    }
  };
})();
