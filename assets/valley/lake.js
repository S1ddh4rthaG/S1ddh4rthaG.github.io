// A second viewpoint in the valley. Reuse the three cached exposures of
// the ridge above the seated figure, then reflect that frame in the water.
function valleyLake(create, day, dusk, moon) {
  const W = 1672, H = 941, tau = 2*Math.PI;
  const {sin, cos, PI, min, max, sqrt, exp} = Math;
  const layer = () => create(1024,576);
  const surface = layer(), sky = layer(), leaves = layer();
  const scene = surface.getContext('2d', {alpha:false});
  const ctx = sky.getContext('2d');
  for (const c of [scene, ctx, leaves.getContext('2d')]) {
    c.scale(surface.width/W, surface.height/H);
    c.lineCap = 'round';
  }
  let seed = 739;
  const random = () => (seed = seed*16807%2147483647)/2147483647;
  const specks = Array.from({length:550},()=>[random(),random(),random()*tau,random()]);
  function oval(c,x,y,a,b,color,angle=0) {
    c.beginPath(); c.ellipse(x,y,a,b,angle,0,tau);
    c.fillStyle=color; c.fill();
  }
  function radial(c,x,y,r,a,b) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,a); g.addColorStop(1,b); return g;
  }
  function glow(c,x,y,r,tint) {
    oval(c,x,y,r,r,radial(c,x,y,r,tint,tint.slice(0,7)+'00'));
  }
  function stroke(c,points,color,width) {
    c.beginPath(); for(const [x,y] of points)c.lineTo(x,y);
    c.lineWidth=width; c.strokeStyle=color; c.stroke();
  }
  function wash(c,y,h,stops) {
    const g=c.createLinearGradient(0,y,0,y+h);
    for(const [u,color] of stops) g.addColorStop(u,color);
    c.fillStyle=g; c.fillRect(0,y,W,h);
  }
  // Dark fingers of wooded land recede towards the far bank.
  function forest(flip, size, tint) {
    const c=leaves.getContext('2d');
    c.save(); c.translate(flip?W:0,0); c.scale(flip?-size:size,1);
    c.fillStyle=tint;
    for(let x=0;x<842;x+=3){
      const y=468-(842-x)*(.064+.018*cos(x/54)) - 4*sin(x/21);
      const h=(7+random()**2*57)*(1-x/900);
      c.fillRect(x,y,4,469-y);
      c.beginPath(); c.moveTo(x,y-h);
      for(let i=1;i<=6;i++){
        c.lineTo(x+(.08+random()*.14)*h*i/6,y-h+h*i/6);
        c.lineTo(x+.007*h*i,y-h+h*i/7);
      }
      c.lineTo(x+h*.18,y+1); c.lineTo(x-h*.16,y+1);
      for(let i=5;i>0;i--){
        c.lineTo(x-.01*h*i,y-h+h*i/7);
        c.lineTo(x-(.11+random()*.11)*h*i/6,y-h+h*i/6);
      }
      c.fill();
    }
    c.restore();
  }
  forest(false,.93,'#111f39a6'); forest(true,.85,'#111b36c4');
  forest(false,.81,'#09182be8'); forest(true,.66,'#071428');
  const plants=layer(), pen=plants.getContext('2d');
  pen.scale(plants.width/W,plants.height/H);
  for(const [x,y,r,flower] of [
    [455,731,93],[563,722,52],[617,792,62,true],[506,846,111],[707,845,31],
    [422,568,46],[524,605,26],[548,577,13],[1142,370,91],[1045,305,51,true],
    [1118,222,61],[987,248,20],[1226,489,35],[1135,501,15],[1199,566,25],
    [345,637,58],[134,508,83],[216,620,39],[289,716,84,true],[1455,426,111]
  ]) lily(pen,{x,y,r,rot:random()*tau,phase:random()*tau,flower});

  function lily(c,{x,y,r,rot,phase,flower}){
    c.save();c.translate(x,y);c.rotate(rot);c.scale(r/100,r/100);
    oval(c,7,14,107,105,'#00161280');
    const bright=phase<3;
    const g=radial(c,-47,-55,158,bright?'#b8cc56':'#609e55',bright?'#246443':'#103e35');
    c.beginPath();c.moveTo(-8,0);
    for(let i=0;i<=72;i++){
      const a=.19+(tau-.36)*i/72,j=97+3*sin(a*9+phase)+random()*4;
      c.lineTo(j*cos(a),j*sin(a));
    }
    c.closePath();c.fillStyle=g;c.fill();c.lineWidth=3;c.strokeStyle='#aed87878';c.stroke();
    for(let i=1;i<18;i++){
      const a=i*tau/18;
      stroke(c,[[0,0],[cos(a+.06)*46,sin(a+.06)*46],[cos(a)*88,sin(a)*88]],'#effa983b',2.2);
    }
    for(let i=0;i<6;i++){
      const a=random()*tau,b=random()*73;
      oval(c,cos(a)*b,sin(a)*b,2+random()*4,3,'#edffd58a');
    }
    if(flower){
      c.translate(-24,20);
      oval(c,4,8,64,59,'#42152a88');
      for(let k=0;k<3;k++)for(let j=0;j<9;j++){
        const a=j*tau/9+k*.38,sz=1-k*.23;
        c.save();c.rotate(a);
        const g=c.createLinearGradient(0,0,70*sz,0);
        g.addColorStop(0,'#8d1534');g.addColorStop(.58,k?'#ff7492':'#e34677');g.addColorStop(1,'#fff8eb');
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(31,-30,72*sz,0);c.quadraticCurveTo(38,29,0,0);c.fillStyle=g;c.fill();c.restore();
      }
      glow(c,0,0,36,'#ffac2f');oval(c,0,0,13,13,'#fff688');
    }
    c.restore();
  }
  // Each fish follows its own closed course. Place each vertebra one
  // segment behind the previous one, with a travelling muscular wave.
  function heading(id,a){
    const dx=866*(-[.258,.275,.21,.36][id]*sin(a)+.09*cos(a*2+id)),dy=H*([.29,.19,.32,.27][id]*cos(a)+.072*cos(2*a+id));
    return Math.atan2(dy,dx);
  }
  function koi(id,t){
    const c=scene,phase=[2.88,.03,1.3,4.07][id];
    const speed=[.246,.21,.29,.265][id];
    const a=phase+t*speed+.07*sin(t*.92+id);
    const x=836+866*([.258,.275,.21,.36][id]*cos(a)+.045*sin(a*2+id)),y=H*(.49+[.29,.19,.32,.27][id]*sin(a)+.036*sin(2*a+id));
    const length=[294,229,184,160][id],step=length/50;
    const beat=t*4.4+id*3;
    const back=[];
    let px=x,py=y,b=a;
    for(let i=0;i<=50;i++){
      const u=i/50,theta=heading(id,b)+(.045+u**3*.92)*sin(beat-u*7.6);
      const d=Math.min(.999,u/.78);
      const radius=length*(.022+.112*Math.pow(sin(PI*d),.62)*(1.12-d))*Math.min(1,sqrt(u*30));
      back.push([px,py,theta,radius]);
      px-=cos(theta)*step;py-=sin(theta)*step;
      b-=step/Math.max(180,Math.hypot(.32*866*sin(b),.33*H*cos(b)+.05*H*cos(2*b+id)));
    }
    function at(i,offset=0){
      const [x,y,theta,r]=back[i];return [x-sin(theta)*offset*r,y+cos(theta)*offset*r];
    }
    const pigment=['#ff4a13','#ffa119','#192535','#ea4520'][id];
    const pearl=['#fff1c5','#ffe070','#fbffed','#fff8d4'][id];
    const hull=new Path2D();
    for(let i=0;i<=40;i++)hull.lineTo(...at(i,1));
    for(let i=40;i>=0;i--)hull.lineTo(...at(i,-1));
    hull.closePath();
    c.save();c.translate(17,24);c.fillStyle='#00111c88';c.fill(hull);c.restore();
    // Forked tail rays, translucent edges and paired pectoral fins.
    for(const sign of [-1,1]){
      for(let j=0;j<13;j++){
        const s=j/12,end=44+Math.round(6*s);
        const ray=[];
        for(let i=36;i<=end;i++){
          ray.push(at(i,sign*(.28+s*3.3)*((i-36)/14)**1.3));
        }
        stroke(c,ray,j%4===0?pearl+'9a':id===1?'#ffb6287b':'#ffe4bd54',length*.009);
      }
      for(const idx of [10,26]){
        const [fx,fy,th]=back[idx];
        c.save();c.translate(fx,fy);c.rotate(th);
        const fin=length*(idx===10?.16:.105);
        c.scale(fin,fin*sign*(1+.15*sin(beat+id)));
        c.beginPath();c.moveTo(0,.4);c.bezierCurveTo(.05,1,-.61,1.45,-1,1.17);
        c.quadraticCurveTo(-.94,.76,-.37,.38);c.fillStyle=pearl+'ac';c.fill();
        for(let j=0;j<4;j++)stroke(c,[[-.15,.53],[-.38-j*.15,1.15]],'#fff9cd98',.035);
        c.restore();
      }
    }
    c.save();c.clip(hull);c.fillStyle=pearl;c.fill(hull);
    for(let j=0;j<=36;j+=3){
      const [x,y,theta,r]=back[j];
      const u=j*.42+id;
      if(sin(u)>.3 || j===21 || id===1 && j%2===0){
        oval(c,...at(j,cos(u)*.47),length*.078,r*.83,pigment,theta+sin(u)*.4);
      }
      if(id===0 && (j===12||j===24))oval(c,...at(j,.63),r*.52,r*.36,'#392b25',theta);
    }
    for(let j=2;j<39;j+=2){
      const [x,y,th,r]=back[j];
      for(let k=-3;k<=3;k++){
        oval(c,...at(j,k*.27),length*.01,r*.11,(k+j)%3?'#fffef331':'#6f300d29',th);
      }
    }
    stroke(c,back.slice(3,37).map((_,j)=>at(j+3,.83)),'#5e351d5e',length*.033);
    stroke(c,back.slice(8,35).map((_,j)=>at(j+8,-.28)),'#fffee562',length*.029);
    c.restore();
    for(const sign of [-1,1]){
      oval(c,...at(4,sign*.82),length*.017,length*.018,'#fff4ad');
      oval(c,...at(4,sign*.83),length*.011,length*.012,'#0c211e');
      stroke(c,[at(1,sign*.85),at(3,sign*1.38)],'#ffefbfaf',3);
    }
  }
  function horizon(t,{twilight,night,sun},x) {
    const c=ctx;
    for(const [img,alpha] of [[day,1],[dusk,twilight],[moon,night]]) {
      if(!alpha)continue;
      c.globalAlpha=alpha;
      c.drawImage(img,img.width*.326,0,img.width*.674,img.height*.539,0,-201,W,671);
    }
    c.globalAlpha=night;
    for(const [a,b,p,s] of specks){
      if(b>.57)continue;
      oval(c,a*W,b*425,.5+s*1.6,.5+s*1.6,'#f6f6d2');
    }
    const y=335-174*Math.abs(sun);
    c.globalAlpha=min(1,max(0,(sun+.11)/.33));
    glow(c,x,y,210,'#ffb05287');
    glow(c,x,y,73,'#fff3b6ca');
    oval(c,x,y,22,22,'#fffad7');
    c.globalAlpha=night;
    glow(c,x,y,173,'#bacdff88'); glow(c,x,y,52,'#bad6ffb0');
    c.beginPath(); c.arc(x,y,21,-1.38,2.7);
    c.bezierCurveTo(x+14,y+14,x+18,y-11,x+4,y-21);
    c.fillStyle='#fffbdc'; c.fill();
    c.globalAlpha=1-night;
    for(let i=0;i<5;i++){
      const a=1430-((t*45+330+43*i)%1480),b=254+14*i+17*sin(t*.6+i);
      const wing=8*sin(5*t+i);
      stroke(c,[[a-11,b-wing],[a,b],[a+12,b-wing]],'#0b182faf',2.5);
    }
    c.globalAlpha=1;
    c.drawImage(leaves,0,0,W,H);
    wash(c,409,60,[[0,'#779ded00'],[1,'#aabbfb43']]);
    for(const [a,b,p,s] of specks) {
      if(s<.86)continue;
      const xx=480+a*635, yy=463-b*8;
      c.globalAlpha=.26+.65*night;
      glow(c,xx,yy,6,'#ff9a4aac');
      oval(c,xx,yy,1.8,1.4,'#ffe69c');
    }
    c.globalAlpha=1;
  }

  function boat(c,x,y,t) {
    c.save(); c.translate(x,y); c.rotate(.026*sin(t*.91));
    // A light hung over the bow, with a long reflection under the hull.
    for(let i=1;i<=24;i++) {
      const off=4*sin(i*7+t*2.3);
      stroke(c,[[off-79,i*3],[off-79+13*sin(i+t),i*3]],'#ffc05f69',2);
    }
    oval(c,0,3,109,4,'#030e21a1');
    for(let i=1;i<9;i++){
      const dx=sin(t*1.4+i*7)*6;
      stroke(c,[[dx-81-i*3,i*3],[dx+79+i*2,i*3]],'#03102045',3);
    }
    c.beginPath(); c.moveTo(-109,-28); c.quadraticCurveTo(0,-6,111,-24);
    c.lineTo(86,0); c.lineTo(-82,0); c.closePath();
    c.fillStyle='#050f20'; c.fill();
    stroke(c,[[-106,-27],[-32,-18],[44,-18],[110,-24]],'#e5b183',2);
    stroke(c,[[-94,-18],[-34,-11],[40,-11],[99,-15]],'#8f5d485d',2);
    stroke(c,[[-92,-12],[-72,-9],[-37,-8]],'#ffad6242',2);
    stroke(c,[[-36,-18],[-31,-10],[42,-10],[47,-18]],'#020c19',3);
    stroke(c,[[-78,-17],[-73,-76],[-88,-76]],'#081424',4);
    stroke(c,[[24,-19],[74,12],[95,15]],'#091328',4);
    glow(c,-82,-60,58,'#ff893a9a'); glow(c,-82,-60,20,'#ffb235df');
    oval(c,-82,-60,6,9,'#ffefae');
    c.restore();
  }
  // Closest to the viewer, grass catches the last light along the edge
  // of the lake. The tips sway more than their roots.
  function grasses(c,t,near,visible,top,aspect) {
    const left=max(0,(W-H*aspect)/2);
    const base=top+H*visible+near*320;
    c.save();
    c.translate(left,base);
    c.scale(visible,visible);
    for(let i=0;i<93;i++){
      const [a,b,p,s]=specks[i], x=a*a*343-13;
      const h=(1-a*.84)*(76+b*b*255);
      const dx=35*cos(p)+sin(t*.69+p*.28)*17+h*.18;
      const edge=sin(t*.72+p)>0;
      c.beginPath(); c.moveTo(x-4,2);
      c.quadraticCurveTo(x+dx*.22,-h*.63,x+dx,-h);
      c.quadraticCurveTo(x+dx*.3,-h*.48,x+6,4);
      c.fillStyle=edge?'#061323':'#081826d4'; c.fill();
      if(s>.6){
        oval(c,x+dx,-h,3,15,'#081523',dx*.005);
        if(edge)oval(c,x+dx+2,-h-6,1.1,9,'#f5c56f99',dx*.005);
      }
    }
    c.restore();
  }
  // Drop rings use the shared clock, so pausing the scene freezes them too.
  const rings=[];
  let time=0;
  function frame(t,light,depth,aspect) {
    time=t;
    const c=scene, {night,twilight}=light;
    const visible=min(1, W/H/aspect);
    const top=H*(1-visible)*.89;
    const cut=top+visible*H*.475-depth*H*.76;
    const horizonX=872-130*night;
    c.globalAlpha=1;
    if(cut>-440) {
      horizon(t,light,horizonX);
      if(cut>0)c.drawImage(sky,0,cut-467,W,H);
    }
    const waterY=max(0,cut-2);
    c.fillStyle='#103752'; c.fillRect(0,waterY,W,H);
    // Horizontal samples get longer and more displaced toward the viewer.
    c.save(); c.translate(0,cut); c.scale(1,-1);
    c.globalAlpha=.78;
    for(let j=max(0,Math.floor(-cut)-8);j<468;){
      const size=2+Math.floor(j/88);
      const dx=(3+j*.063)*(sin(t*1.6+j*.42)+.6*cos(j*.16-t*1.2));
      c.drawImage(sky,0,(466-j-size)*sky.height/H,sky.width,(size+2)*sky.height/H,
        dx-28,-j-size,W+56,size+1);
      j+=size;
    }
    c.restore();
    wash(c,cut,1340,[[0,'#163e6211'],[.16,'#122a4d88'],[.34,'#083049'],[.53,'#084853'],[.86,'#0b303f'],[1,'#061627']]);
    c.globalAlpha=night*.68;
    c.fillStyle='#060e2a'; c.fillRect(0,waterY,W,H);
    c.globalAlpha=1;
    for(const [a,b,p,s] of specks) {
      const x=a*W,y=cut+b*b*640;
      if(y<0||y>H)continue;
      const shine=exp(-(((x-horizonX)/(32+b*104))**2))*(.65+.35*cos(p+2*t));
      c.globalAlpha=(1-b*b)*(.13*s+shine);
      oval(c,x,y,2+s*18,1.4,night>.6?'#d8edff':'#ffeca6');
    }
    // A path of glints beneath the sun or moon.
    for(let i=0;i<165;i++){
      const [a,b,p,s]=specks[i], y=cut+318*b*b;
      if(y<0)continue;
      const x=horizonX+(a-.5)*(33+b*120)+sin(p+t)*6;
      c.globalAlpha=(1-b)*(.47+.43*cos(p+2*t));
      oval(c,x,y,2+s*14,.9+s,night>.55?'#bfdbff':'#ffdb85');
    }
    c.globalAlpha=1;
    if(cut>-176)boat(c,739+49*sin(t*.107),cut+104+2*cos(t*1.42),t);
    const near=min(1,max(0,(depth-.22)/.78));
    if(near>0){
      c.save();
      c.translate(836,top+H*visible*.53+(1-near)*380);
      const scale=min(.97,visible*1.38,aspect*1.36);
      c.scale(scale,scale);
      c.translate(-836,-471);
      c.globalAlpha=near*.33;
      for(const [a,b,p,s] of specks) {
        if(s<.91)continue;
        glow(c,a*W+sin(t*.55+p)*29,b*H,135,'#5dc9a150');
      }
      c.globalAlpha=near*(1-night*.36);
      for(const id of [2,1,0])koi(id,t*.63);
      c.globalAlpha=near*(.94-night*.51);
      c.drawImage(plants,0,3*sin(t*.67),W,H);
      c.restore();
    }
    for(const [a,b,p,s] of specks) {
      const x=a*W+15*cos(t*.58+p),y=cut+b*1320+11*sin(t*.52+p);
      if(y<0||y>H)continue;
      if(s>.968) {
        const u=(t*.26+p)%1;
        c.globalAlpha=.32*sin(PI*u);
        c.beginPath(); c.ellipse(x,y,90*u,(9+52*near)*u,0,0,tau);
        c.strokeStyle='#b6f9f9'; c.lineWidth=1.5; c.stroke();
      }
      c.globalAlpha=max(0,sin(p+t*1.3))*(.52+twilight*.46);
      if(s>.89)glow(c,x,y,19,'#ffd263a1');
      oval(c,x,y,s*2.9,s*1.6,'#ffefba');
    }
    if(near<1){
      c.globalAlpha=1-near;
      grasses(c,t,near,visible,top,aspect);
    }
    for(const [x,y,birth] of rings){
      for(let i=0;i<3;i++){
        const u=(t-birth-i*.2)/2.2;
        if(u<=0||u>=1)continue;
        c.globalAlpha=(1-u)*.8;
        c.beginPath(); c.ellipse(x,y,164*u,(36+88*near)*u,0,0,tau);
        c.strokeStyle='#c8f9f6'; c.lineWidth=3; c.stroke();
      }
    }
    c.globalAlpha=1;
    return surface;
  }
  frame.ripple=(x,y)=>{
    rings.push([x,y,time]);
    if(rings.length>5)rings.shift();
  };
  return frame;
}
