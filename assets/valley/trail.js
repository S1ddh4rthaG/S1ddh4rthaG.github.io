// Cache the colour grades. The animated water, footsteps and rim light share the same clock.
function valleyTrail(photo,create,walker){
  const {sin,cos,PI,max,min}=Math;
  const layer=create(1248,702), c=layer.getContext('2d');
  const grade=(cold)=>{
    const img=create(layer.width,layer.height),g=img.getContext('2d');
    g.drawImage(photo,0,0,img.width,img.height);
    const pixels=g.getImageData(0,0,img.width,img.height), d=pixels.data;
    for(let i=0;i<d.length;i+=4){
      const l=d[i]*.24+d[i+1]*.59+d[i+2]*.17;
      const air=max(0,1-Math.abs(i/d.length-.31)*3);
      const highlight=(l/255)**3;
      d[i]=cold?l*.14+highlight*54:d[i]*.94+d[i+2]*.22+air*36;
      d[i+1]=cold?l*.24+highlight*58:d[i+1]*.48+d[i]*.12+air*20;
      d[i+2]=cold?l*.42+air*22+highlight*47:d[i+2]*.71+air*31;
    }
    g.putImageData(pixels,0,0);
    return img;
  };
  const dusk=grade(false),moon=grade(true);
  // Sample the painted patches of shade once. Interpolate as feet cross them.
  const map=create(104,59).getContext('2d');
  map.imageSmoothingQuality='high';
  map.drawImage(photo,0,0,104,59);
  const trailPixels=map.getImageData(0,0,104,59).data;
  function sunlight(x,y){
    const a=x*104/1672-.5,b=y*59/941-.5;
    const i=Math.floor(a),j=Math.floor(b),p=(j*104+i)*4;
    const sample=q=>mix(trailPixels[q],trailPixels[q+4],a-i);
    return min(1,max(0,(mix(sample(p),sample(p+416),b-j)-113)/123));
  }
  c.scale(layer.width/1672,layer.height/941);
  c.lineCap='round';
  function line(x,y,a,b,color,width){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  function oval(x,y,w,h,color,r=0){
    c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);c.fillStyle=color;c.fill();
  }
  function footprint(x,y,r){
    c.save();
    c.translate(x,y);
    c.rotate(-.16);
    c.scale(r,r*.17);
    const shade=c.createRadialGradient(0,0,0,0,0,1);
    shade.addColorStop(0,'#140918ce');
    shade.addColorStop(1,'#28112e00');
    oval(0,0,1,1,shade);
    c.restore();
  }
  // Project the trail, foot contacts and joints through the same lens.
  // One world unit is roughly a centimetre. Steps advance in world space.
  const focus=1580;
  function track(n){
    const z=1747+72*n;
    const lane=1287+83*sin(n*.082);
    return {x:(lane-836)*z/focus,y:0,z};
  }
  function project({x,y,z}){
    const scale=focus/z;
    return {x:836+x*scale,y:455+(345-y)*scale,scale};
  }
  // A small transparent layer keeps limb joints opaque through dusk.
  const left=1100,top=480,width=340,height=350;
  const figures=create(width*2,height*2),actor=figures.getContext('2d');
  const shadow=create(width*2,height*2),cast=shadow.getContext('2d');
  actor.scale(2,2);actor.translate(-left,-top);
  function bone(a,b,width,rect,flip=false){
    const dx=b.x-a.x,dy=b.y-a.y;
    const length=Math.hypot(dx,dy);
    actor.save();
    actor.translate(a.x,a.y);actor.rotate(-Math.atan2(dx,dy));
    if(flip)actor.scale(-1,1);
    // Round the cloth at each joint, keeping overlap proportional to depth.
    const half=width/2,overlap=width*.28;
    actor.beginPath();
    actor.moveTo(-half,overlap);
    actor.quadraticCurveTo(-half,-overlap,0,-overlap);
    actor.quadraticCurveTo(half,-overlap,half,overlap);
    actor.lineTo(half,length-overlap);
    actor.quadraticCurveTo(half,length+overlap,0,length+overlap);
    actor.quadraticCurveTo(-half,length+overlap,-half,length-overlap);
    actor.closePath();actor.clip();
    actor.drawImage(walker,...rect,-half,-overlap,width,length+2*overlap);
    actor.restore();
  }
  const smooth=u=>(u=max(0,min(1,u)),u*u*(3-2*u));
  const mix=(a,b,u)=>a+(b-a)*u;
  // A contact stays at the same point on the trail until toe-off. The
  // final stride closes alongside the supporting foot instead of sliding it.
  function leg(root,n,side){
    const phase=(n+(side>0?1:0))%2;
    const contact=n-phase;
    const start=min(21.46,contact+.46), end=min(21.46,contact+2.46);
    const travel=min(1,end-start);
    const swing=smooth((phase-1.13)/.87);
    const roll=smooth((phase-.88)/.49)*(1-smooth((phase-1.37)/.5))*travel;
    const airborne=smooth((phase-1.12)/.31)*(1-smooth((phase-1.43)/.57))*travel;
    const at=track(mix(start,end,swing)+.14*roll);
    const ankle={x:at.x+side*7.6,y:9+10*roll+6*airborne,z:at.z};
    const hip={x:root.x+side*9.4,y:root.y+side*root.drop,z:root.z-side*root.twist};
    const dx=ankle.x-hip.x,dy=ankle.y-hip.y,dz=ankle.z-hip.z;
    const span=Math.hypot(dx,dy,dz);
    // Resolve the knee forward along the local tangent of the painted path.
    const bend=Math.sqrt(max(0,47**2-span**2/4));
    const dot=(dx*root.tangent+dz)/(span*span);
    const ax=root.tangent-dot*dx,ay=-dot*dy,az=1-dot*dz;
    const reach=bend/Math.hypot(ax,ay,az);
    const knee={x:hip.x+dx/2+ax*reach,y:hip.y+dy/2+ay*reach,z:hip.z+dz/2+az*reach};
    const a=project(hip),b=project(knee),d=project(ankle);
    const k=d.scale;
    const ground=project({...ankle,y:0});
    footprint(ground.x-2*k,ground.y,18*k*(1-.64*airborne));
    bone(a,b,19.5*k,[289,374,69,133],side<0);
    bone(b,d,16.5*k,[282,502,59,151],side<0);
    actor.save();actor.translate(d.x,d.y);actor.scale(side*k,k);
    actor.rotate(-.085*roll);
    actor.drawImage(walker,272,649,69,60,-9,-4,19,14);
    if(roll>0){
      actor.globalAlpha=roll;
      actor.drawImage(walker,211,579,58,110,-7.5,-4,15,13+10*roll);
    }
    actor.restore();
  }
  function arm(root,side,beat,pace){
    // Swing from the shoulder. The wrist trails the elbow on the return.
    const upper=side*.32*cos(beat-.14)*pace;
    const lower=side*.39*cos(beat-.43)*pace+.21;
    const shoulder={x:root.x+20*side,y:root.y+56+side*root.drop,z:root.z+side*root.twist};
    const joint=(base,length,angle,out)=>{
      const dz=length*sin(angle);
      return {x:base.x+out*side+root.tangent*dz*.47,y:base.y-length*cos(angle),z:base.z+dz};
    };
    const elbow=joint(shoulder,31,upper,3.6);
    const hand=joint(elbow,38,lower,1.7);
    const a=project(shoulder), b=project(elbow), d=project(hand);
    bone(a,b,16.5*a.scale,[176,150,55,115],side>0);
    bone(b,d,13.5*d.scale,[159,260,53,161],side>0);
  }
  function travellers(seconds,{night,twilight}){
    // Slight changes of cadence, followed by one short settling step.
    const time=seconds<12?seconds:12+(seconds-12)*(1-(seconds-12)/4);
    const n=time*22/13+.046*sin(time*4*PI/13)+.022*sin(time*10*PI/13);
    const beat=PI*n,pace=1-smooth((n-20.75)/1.25);
    const center=n-.54*smooth(n-21);
    const root=track(center);
    root.tangent=(track(center+.1).x-track(center-.1).x)/14.4;
    root.x-=3*sin(beat+.12)*pace;
    root.y=101-(1.8+2.15*cos(2*beat-.52))*pace;
    root.drop=-1.05*sin(beat)*pace;
    root.twist=2.25*cos(beat)*pace;
    const {x,y,scale:k}=project(root);
    const floor=project({...root,y:0});
    const sun=sunlight(x,floor.y);
    footprint(x-26*k,floor.y+3*k,67*k);
    actor.save();
    actor.clearRect(left,top,width,height);
    const far=cos(beat)>0?-1:1;
    leg(root,n,far);leg(root,n,-far);
    arm(root,-1,beat,pace);arm(root,1,beat,pace);
    actor.save();actor.translate(x,y);actor.scale(k,k);
    actor.rotate(-.011*sin(beat+.34)*pace);
    actor.beginPath();actor.moveTo(-22,9);actor.lineTo(-17,-29);actor.lineTo(-24,-55);
    actor.lineTo(-24,-104);actor.lineTo(24,-104);actor.lineTo(24,-55);
    actor.lineTo(17,-29);actor.lineTo(22,9);actor.closePath();actor.clip();
    actor.drawImage(walker,202,0,172,384,-24,-99,48,107);
    actor.restore();
    // A separate, shorter gait lets the cat get a little ahead, then wait.
    const distance=center+.62+.5*sin(center*.49)+.24*sin(center*.86);
    const step=distance*2.15;
    const pet=project(track(distance));
    const offset=61+8*sin(distance*.43);
    const px=pet.x-offset*pet.scale;
    const trot=PI*step;
    footprint(px-7*pet.scale,pet.y,28*pet.scale);
    const bob=.7*cos(2*trot)*pace;
    for(const side of [-1,1]){
      const phase=(step+(side>0?1:0))%2;
      const progress=smooth((phase-1.1)/.9);
      const contact=(step-phase+.55+2*progress)/2.15;
      const toe=project(track(mix(distance,contact,pace)));
      const rise=4.8*sin(PI*progress)*pace;
      const paw={x:toe.x-(offset-side*4.4)*toe.scale,y:toe.y-rise*toe.scale};
      const hock={x:px+(side*5+1.15*sin(trot)*pace)*pet.scale,y:pet.y-(18-bob)*pet.scale};
      bone(hock,paw,10*pet.scale,[side<0?128:152,648,24,57]);
    }
    actor.translate(px,pet.y);actor.scale(pet.scale,pet.scale);
    actor.translate(1.15*sin(trot)*pace,bob);
    actor.rotate(.024*sin(trot-.42)*pace);
    // Keep the ears level while the raised tip follows the pelvis with a lag.
    actor.drawImage(walker,115,560,88,91,-18,-48.2,36,31.2);
    actor.save();
    actor.translate(-5,-47);
    actor.rotate(.20*sin(2.8*time-.4)+.10*sin(trot-.75)*pace);
    actor.drawImage(walker,115,500,88,63,-13,-22,36,22.8);
    actor.restore();
    actor.restore();

    cast.globalCompositeOperation='copy';
    cast.drawImage(figures,0,0);
    cast.globalCompositeOperation='source-in';
    // Fade the cast shadow into the smaller shadows under the two boots.
    const base=(floor.y-top)*2;
    const fade=cast.createLinearGradient(0,base-95*k,0,base);
    fade.addColorStop(0,'#180e27');fade.addColorStop(1,'#180e2710');
    cast.fillStyle=fade;cast.fillRect(0,0,shadow.width,shadow.height);
    c.save();
    c.translate(0,floor.y);
    c.transform(1,0,.63+.48*twilight,-.17,0,0);
    c.globalAlpha=(.16+.27*sun)*(1-.76*night);
    c.drawImage(shadow,left,top-floor.y,width,height);
    c.restore();
    // Warm bounce from the path, a cool canopy shadow and a narrow lit edge.
    actor.save();
    actor.globalCompositeOperation='source-atop';
    const tint=(color,alpha)=>{
      actor.fillStyle=color;actor.globalAlpha=alpha;actor.fillRect(left,top,width,height);
    };
    tint('#311d41',.26*(1-sun));
    tint('#ffab43',.085*sun);
    tint('#b5351a',twilight*(.22+.12*sun));
    tint('#061938',night*.7);
    actor.restore();

    // Subtract an offset silhouette to catch the light on the uphill side.
    cast.globalCompositeOperation='source-in';
    cast.fillStyle=night>.5?'#9fcfff':'#ffdc8b';
    cast.fillRect(0,0,shadow.width,shadow.height);
    cast.globalCompositeOperation='destination-out';
    cast.drawImage(figures,night>.5?3.2*k:-4.8*k,4*k);
    actor.save();actor.globalCompositeOperation='source-atop';
    actor.globalAlpha=.10+.42*sun*(1-night)+.09*night;
    actor.drawImage(shadow,left,top,width,height);
    actor.restore();
    c.drawImage(figures,left,top,width,height);
  }
  return (t,light,seconds)=>{
    const {twilight,night}=light;
    for(const [img,a] of [[photo,1],[dusk,twilight],[moon,night]]){
      if(a){c.globalAlpha=a;c.drawImage(img,0,0,1672,941)}
    }
    // Scatter the last sunlight along the far shore, then cool the reflection.
    const haze=c.createRadialGradient(921,304,0,921,304,445);
    haze.addColorStop(0,'#ffca75a0');haze.addColorStop(1,'#ff9c3b00');
    c.globalAlpha=.28+.38*twilight;
    c.globalAlpha*=1-night;
    c.fillStyle=haze;c.fillRect(470,0,900,620);
    // A crescent above the pass and a broken column of moonlight on the water.
    if(night>0){
      const mx=562+24*sin(t*.033), my=162-58*night;
      const bloom=c.createRadialGradient(mx,my,4,mx,my,174);
      bloom.addColorStop(0,'#c4e8ffac');bloom.addColorStop(1,'#89baff00');
      c.globalAlpha=night;
      oval(mx,my,174,174,bloom);
      c.beginPath();c.arc(mx,my,19,-1.36,2.7);
      c.bezierCurveTo(mx+14,my+14,mx+17,my-10,mx+4,my-19);
      c.fillStyle='#fffce4';c.fill();
      for(let j=0;j<72;j++){
        const y=456+j*3,x=mx+sin(j*41+t*1.6)*(10+.79*j);
        c.globalAlpha=night*(1-j/73)*(.48+.42*sin(t*2+j));
        line(x-4-j%7,y,x+7+j%8,y,'#bce9ff',1.7);
      }
    }
    for(let i=0;i<175;i++){
      const x=322+(i*313)%766,y=453+(i*107)%179;
      c.globalAlpha=.56*max(0,cos(i*1.7+t*2.5))**4;
      line(x+sin(i+t)*7,y,x+5+i%13,y,night>.45?'#b5eeff':'#fffbd3',1+i%2);
      c.globalAlpha=night*(.5+.38*cos(i+t));
      oval(x,y%177,1,1,'#d0edff');
    }
    c.globalAlpha=1;
    travellers(seconds,light);
    for(let i=0;i<52;i++){
      c.globalAlpha=(.36+twilight*.58)*max(0,sin(i*7+t*1.8));
      oval((i*347)%1672+20*cos(t+i),545+(i*103)%322+15*sin(t+i),2.6,2.6,'#fff6a7');
    }
    c.globalAlpha=1;
    return layer;
  };
}
