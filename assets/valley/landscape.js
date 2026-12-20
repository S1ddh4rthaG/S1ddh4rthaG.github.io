// The sun drives both the panorama and every illustration. Day blends
// into twilight before the moon rises, then the sequence reverses at dawn.
function valleyLight(phase) {
  const smooth = x => {
    x = Math.max(0, Math.min(1, x));
    return x*x*(3-2*x);
  };
  const sun = Math.cos(phase * Math.PI * 2);
  return {
    sun,
    twilight: 1 - smooth((sun - .01) / .79),
    night: smooth((-sun - .01) / .72)
  };
}

// The same pixels define the terrain at all hours. Only its lighting changes.
function landscape(canvas,photo,create,ledge){
  const c=canvas.getContext('2d',{alpha:false});
  const pet=create(220,164),brush=pet.getContext("2d",{willReadFrequently:true});
  const W=canvas.width,H=canvas.height,w=1672,h=941;
  const {PI,cos,sin,max,min,pow,exp}=Math;
  const sat=x=>max(0,min(1,x));
  const smooth=x=>(x=sat(x),x*x*(3-2*x));
  const dusk=create(W,H),moonlight=create(W,H);
  c.drawImage(photo,0,0,W,H);
  const day=c.getImageData(0,0,W,H).data;
  const a=c.createImageData(W,H),b=c.createImageData(W,H);
  const ridge=[[0,420],[152,422],[218,445],[293,427],[354,445],[380,437],[449,452],[539,418],[655,459],[723,430],[759,451],[838,471],[875,453],[962,471],[1000,465],[1120,480],[1190,468],[1242,480],[1310,454],[1371,418],[1414,393],[1453,420],[1500,365],[1543,373],[1609,307],[1672,362]];
  for(let i=0,k=0;i<W;i++){
    const x=i*w/W;
    while(x>ridge[k+1][0])k++;
    const [x0,y0]=ridge[k],[x1,y1]=ridge[k+1];
    const height=y0+(y1-y0)*(x-x0)/(x1-x0);
    for(let j=0;j<H;j++){
      const y=j*h/H,p=(j*W+i)*4;
      const r=day[p],g=day[p+1],bl=day[p+2],l=.3*r+.5*g+.2*bl;
      const sky=smooth((height-y+6)/16)*smooth((l-38)/55);
      const horizon=exp(-((y-463)**2/19400));
      const flare=exp(-((x-1070)**2/168000+(y-460)**2/30500));
      const cloud=smooth((r-.6*g-20)/80);
      const lit=sat((r-bl*.49)/125);
      const shade=1-sky;
      // Warm light skims the high ridges and the rim of the shirt.
      a.data[p]=sky*(8+r*.69+52*y/500+horizon*121+flare*76+cloud*55)+shade*(r*.87+bl*.31+l*.08+flare*87);
      a.data[p+1]=sky*(g*.33+10+horizon*65+flare*76+cloud*14)+shade*(g*.45+r*.17+flare*35);
      a.data[p+2]=sky*(bl*.68+13-horizon*56-flare*48)+shade*(bl*.72+r*.13+13*lit);
      const mist=sky*exp(-((y-490)**2/41500));
      b.data[p]=sky*(4+bl*.036+cloud*14+mist*15)+shade*(l*.146+lit*6);
      b.data[p+1]=sky*(7+bl*.071+cloud*20+mist*31)+shade*(g*.235+bl*.08);
      b.data[p+2]=sky*(14+bl*.15+cloud*28+mist*47)+shade*(bl*.42+l*.13+5);
      a.data[p+3]=b.data[p+3]=255;
    }
  }
  dusk.getContext('2d').putImageData(a,0,0);
  moonlight.getContext('2d').putImageData(b,0,0);
  let seed=2001;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const stars=Array.from({length:335},()=>[rnd()*w,355*rnd(),rnd()*6.28,rnd()**4]);
  const fire=Array.from({length:75},()=>[rnd()*w,655+rnd()*223,rnd()*6.28]);
  const lights=Array.from({length:64},()=>[864+rnd()*522,530+rnd()*106,rnd()*6.28]);
  const blades=Array.from({length:180},()=>[rnd()*w,rnd()*58+11,rnd()*6.28]);
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=color;c.fill();
  }
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');dot(x,y,r,g);
  }
  function line(x,y,a,b,color,width){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  // A tile of hand-sized character cells lets detail show through at every width.
  const tile=create(252,252),ink=tile.getContext('2d');
  ink.font='bold 8px monospace';ink.textAlign='center';ink.textBaseline='middle';
  const chars='.,:-=~+*%#xo;:<>'; 
  ink.fillStyle='#000';ink.fillRect(0,0,252,252);
  ink.fillStyle='#fff';
  for(let j=0;j<252;j+=7)for(let i=0;i<252;i+=6)ink.fillText(chars[Math.floor(rnd()*chars.length)],i+3,j+3.5);
  const grain=c.createPattern(tile,'repeat');
  let lake,shot=0,clock=0,meteor=-5;
  canvas.addEventListener('pointerdown', e=>{
    if(document.body.hasAttribute('data-paused'))return;
    if(shot<.5){meteor=clock;return}
    if(!lake || shot<1.95)return;
    const rect=canvas.getBoundingClientRect();
    const scale=max(rect.width/w,rect.height/h);
    const x=w/2+(e.clientX-rect.left-rect.width/2)/scale;
    const y=h/2+(e.clientY-rect.top-rect.height/2)/scale;
    lake.ripple(x,y);
  });
  // One set of distant peaks stays behind the trees all the way to shore.
  const bluff=new Path2D('M0 641 Q215 790 328 709 L429 740 592 753 610 716 605 711 616 684 Q621 620 638 615 L676 599 683 586 663 549 Q665 510 701 512 Q741 516 731 553 L716 586 726 600 762 614 Q777 629 782 680 L794 715 802 749 1140 742 1450 734 1672 686 V941 H0Z');
  const shore=create(W,H), g=shore.getContext('2d');
  g.scale(W/w,H/h);
  const seam=g.createLinearGradient(0,282,0,422);
  seam.addColorStop(0,'transparent');seam.addColorStop(1,'black');
  const pool=create(W,H), p=pool.getContext('2d');
  p.translate(W/2,H/2);p.scale(W/2,H/2);
  const rim=p.createRadialGradient(0,0,.75,0,0,1);
  rim.addColorStop(0,'black');rim.addColorStop(1,'transparent');
  return function frame(t,phase,ratio,light,stage,walking,trail,paw){
    shot=stage;clock=t;
    const u=min(stage,1), v=max(0,stage-1);
    const shift=min((1-ratio)*.5,max(0,.31-.31*ratio));
    c.save();
    c.scale(W/w,H/h);
    // Follow the bend, then pitch down over the water near the left bank.
    const zoom=5.6**v;
    const cx=836+shift*w*u*(1-v)-110*v;
    const cy=470.5+104*v;
    c.translate(836,470.5);c.scale(zoom,zoom);c.translate(-cx,-cy);
    if(v<1){
      c.save();
      c.translate(836-90*u,470.5-206*u);
      c.scale(1+.32*u,1+.32*u);c.translate(-836,-470.5);
      c.scale(w/W,h/H);
      ridgeView(t,phase,ratio,light);
      c.restore();
    }
    if(stage>0 && stage<2){
      g.globalCompositeOperation='copy';
      g.drawImage(trail(t,light,walking),0,0,w,h);
      g.globalCompositeOperation='destination-in';
      g.fillStyle=seam;g.fillRect(0,0,w,h);
      c.globalAlpha=smooth(u/.12);
      // Move the path and its occupants as one plane beneath the ridge.
      c.drawImage(shore,0,(453-80*u)*(1-smooth((u-.36)/.64)),w,h);
      c.globalAlpha=1;
    }
    if(u<.56){
      c.save();
      c.translate(836-300*u,480+892*u);
      c.scale(1+1.08*u,1+1.08*u);c.translate(-836,-480);
      c.save();c.clip(bluff);
      c.drawImage(ledge,0,0,w,h);
      c.globalAlpha=light.twilight*.31;
      c.fillStyle='#992820';c.fillRect(0,0,w,h);
      c.globalAlpha=light.night*.75;
      c.fillStyle='#051732';c.fillRect(0,0,w,h);
      c.restore();
      foreground(t,light);
      c.restore();
    }
    if(v===1){
      lake ??= valleyLake(create);
      c.drawImage(lake(t,light,canvas.clientWidth/canvas.clientHeight,paw,v),576.125,490.075,299.75,168.85);
    } else if(v>0){
      lake ??= valleyLake(create);
      const water=lake(t,light,canvas.clientWidth/canvas.clientHeight,paw,v);
      // At grazing angles the mountains reflect over the underwater detail.
      const tilt=smooth(v), width=780-235*tilt, height=211+96*tilt;
      p.globalCompositeOperation='copy';
      p.drawImage(water,-1,-1,2,2);
      p.globalCompositeOperation='destination-in';
      p.fillStyle=rim;p.fillRect(-1,-1,2,2);
      c.globalAlpha=smooth(v*1.65);
      c.drawImage(pool,726-width/2,574.5-height/2,width,height);
    }
    c.restore();
    c.globalAlpha=.108;
    c.globalCompositeOperation='overlay';
    c.fillStyle=grain;c.fillRect(0,0,W,H);
    c.globalCompositeOperation='source-over';c.globalAlpha=1;
  };
  function ridgeView(t,phase,ratio,{sun,twilight,night}){
    c.drawImage(photo,0,0,W,H);
    c.globalAlpha=twilight;c.drawImage(dusk,0,0);
    c.globalAlpha=night;c.drawImage(moonlight,0,0);
    c.save();c.scale(W/w,H/h);c.lineCap='round';
    for(const [x,y,p,z] of stars){
      c.globalAlpha=(.76+.24*sin(1.9*t+p))*(night+.12*twilight);
      dot(x,y,.65+z*1.95,'#fffce0');
      if(z>.89){glow(x,y,10,'#ccddff9a');line(x,y-5,x,y+5,'#feffe7',1)}
    }
    // Sunlight passes behind the ridge before the moon rises.
    const span=min(1,ratio);
    const arc=smooth((span-.62)/.32);
    const sx=836+span*(443-139*sin(phase*PI*2)),sy=443-(86+128*arc)*sun;
    c.globalAlpha=smooth((sun+.11)/.33);
    glow(sx,sy,245,'#ffbc687e');glow(sx,sy,111,'#ffda8899');
    dot(sx,sy,23,'#fffbd4');
    const mx=836-span*(445-80*sin(phase*PI*2)),my=435+(98+182*arc)*sun;
    c.globalAlpha=night;
    glow(mx,my,124,'#badcff66');glow(mx,my,54,'#bbddff75');
    c.beginPath();c.arc(mx,my,21,-1.38,2.7);
    c.bezierCurveTo(mx+14,my+14,mx+18,my-11,mx+4,my-21);c.fillStyle='#fffbdc';c.fill();
    const wish=t-meteor<1.32;
    const comet=(wish?t-meteor:t%21)/1.32;
    if(comet<1){
      const x=836+span*(440-comet*640),y=50+comet*137;
      for(let k=0;k<24;k++){
        c.globalAlpha=(wish?1:night)*sin(PI*comet)*(1-k/24);
        line(x+k*3,y-k*1.28,x+k*3+3,y-k*1.28-1.28,'#feffed',2);
      }
    }
    for(let i=0;i<4;i++){
      const x=1740-((t*44+398+i*46)%1940),y=365-12*i+16*sin(.75*t+i*.6);
      const wing=8*sin(t*6.7+i);
      c.globalAlpha=(1-night)*.85;
      line(x-11,y-wing,x,y,'#121931',2.9);line(x+11,y-wing,x,y,'#121931',2.9);
    }
    for(const [x,y,p] of lights){
      c.globalAlpha=(.71+.25*cos(t*1.7+p))*night;
      glow(x,y,10,'#ffd6758f');dot(x,y,1.9,'#ffdc8b');
    }
    c.globalAlpha=1;
    c.restore();
  }
  function foreground(t,{night,twilight}){
    c.save();
    brush.clearRect(0,0,220,164);
    brush.save();brush.scale(.8,.8);brush.translate(-849,-630);
    tabby(brush,t,night);brush.restore();
    const cat=brush.getImageData(0,0,220,164);
    for(let p=0;p<cat.data.length;p+=4){
      const rgb=cat.data;
      if(!rgb[p+3])continue;
      const edge=smooth((rgb[p+1]-108)/86);
      const grain=((p*37)%103)/103-.5;
      rgb[p]=rgb[p]*(.94-.13*twilight-.49*night)+grain*13;
      rgb[p+1]=rgb[p+1]*(.94-.23*twilight-.36*night)+night*(9+38*edge)+grain*7;
      rgb[p+2]=rgb[p+2]*(.95-.1*twilight)+night*(24+42*edge);
    }
    brush.putImageData(cat,0,0);
    c.drawImage(pet,849,630,275,205);
    for(const [x,l,p] of blades){
      const y=864+32*sin(p*4)-50*pow((x-840)/845,2);
      const bend=12*sin(.9*t+x*.005+p*.35)+7*cos(p);
      line(x,y,x+bend,y-l,'#07112198',2.4);
      c.globalAlpha=.55*(1-night);
      if(p>3.8)line(x+bend,y-l,x+bend*1.08,y-l-6,'#f7b948',2.6);
      c.globalAlpha=1;
    }
    for(const [x,y,p] of fire){
      const light=max(0,sin(1.45*t+p)),xx=x+35*cos(p+t*.81),yy=y+18*sin(t+p);
      c.globalAlpha=(.18+twilight*.78)*light;
      glow(xx,yy,18,'#fff344b3');dot(xx,yy,2.35,'#fff48a');
    }
    c.restore();
  }
}
