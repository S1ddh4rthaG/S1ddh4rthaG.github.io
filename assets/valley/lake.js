// Overhead view of the shallows. All coordinates use the same 1672 × 941 frame.
function valleyLake(create) {
  const W = 1672, H = 941, tau = 2*Math.PI;
  const {sin, cos, PI, min, max, sqrt, exp} = Math;
  const surface=create(1440,810);
  const scene=surface.getContext('2d',{alpha:false});
  scene.scale(surface.width/W,surface.height/H);
  scene.lineCap='round';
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
  const plants=create(1440,878), pen=plants.getContext('2d');
  pen.scale(plants.width/W,810/H);
  for(const [x,y,r,flower] of [
    [455,731,93],[563,722,52],[617,792,62,true],[506,846,111],[707,845,31],
    [345,306,46],[524,605,26],[548,577,13],[1142,370,91],[1045,305,51,true],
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
  function koi(id,t,play){
    const c=scene,phase=[2.88,.03,1.3,4.07][id];
    const speed=[.246,.21,.29,.265][id];
    const a=play?play.angle:phase+t*speed+.07*sin(t*.92+id);
    const x=play?play.x:836+866*([.258,.275,.21,.36][id]*cos(a)+.045*sin(a*2+id)),y=play?play.y:H*(.49+[.29,.19,.32,.27][id]*sin(a)+.036*sin(2*a+id));
    const length=[294,229,184,160][id],step=length/50;
    const beat=t*4.4+id*3;
    const back=[];
    let px=x,py=y,b=a;
    for(let i=0;i<=50;i++){
      const u=i/50,theta=(play?Math.atan2(112*cos(b),-162*sin(b)):heading(id,b))+(.045+u**3*.92)*sin(beat-u*7.6);
      const d=Math.min(.999,u/.78);
      const radius=length*(.022+.112*Math.pow(sin(PI*d),.62)*(1.12-d))*Math.min(1,sqrt(u*30));
      back.push([px,py,theta,radius]);
      px-=cos(theta)*step;py-=sin(theta)*step;
      b-=step/Math.max(play?120:180,Math.hypot(.32*866*sin(b),.33*H*cos(b)+.05*H*cos(2*b+id)));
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
  const rings=[];
  let time=0;
  function frame(t,light,aspect,cat,travel) {
    time=t;
    const c=scene,{night,twilight}=light;
    const visible=min(1,W/H/aspect);
    c.globalAlpha=1;
    wash(c,0,H,[[0,'#102b59'],[.34,'#006275'],[.59,'#037970'],[.82,'#05405a'],[1,'#061634']]);
    c.globalAlpha=night*.63;
    c.fillStyle='#050d30';c.fillRect(0,0,W,H);
    // Overscan keeps the near water continuous outside the final framing.
    c.save();
    const framing=travel===1?1:1-.45*travel*travel*(3-2*travel);
    c.translate(W*(1-framing)/2,H*(1-framing)/2);
    c.scale(framing,framing);
    // Track from open water to the rock. Everything shares the same bank.
    const approach=max(0,min(1,(travel-.42)/.58));
    c.translate(-W*.53*(1-approach*approach*(3-2*approach)),0);
    // Shafts of amber light fall through the canopy over cooler deep water.
    c.save();
    c.globalCompositeOperation='screen';
    c.globalAlpha=(1-night*.83)*(.44+.12*twilight);
    for(let i=0;i<5;i++){
      c.save();
      c.translate(245+i*108+9*cos(t*.23+i),190+42*sin(i*9));
      c.rotate(.53);c.scale(1,4.2);
      const r=57+27*cos(i*3);
      glow(c,0,0,r,i%2?'#6aefb456':'#f8da787e');
      c.restore();
    }
    c.restore();
    // Sunlight refracted by two intersecting wave trains.
    for(let j=0;j<22;j++){
      const row=[];
      for(let i=0;i<=56;i++){
        const y=j*46+22*sin(i*.48+t*.8+j)+15*cos(t*.7+i*.32-j*.92);
        row.push([i*30+7*sin(y*.04+t),y]);
      }
      c.globalAlpha=(1-night*.78)*(.12+.08*cos(t+j));
      stroke(c,row,'#75f7de',2.5);
    }
    c.save();
    c.translate(836,H*.53);
    const scale=min(.97,visible*1.38,aspect*1.14);
    c.scale(scale,scale);
    c.translate(-836,-471);
    c.globalAlpha=1-night*.26;
    for(const id of [2,1,0])koi(id,t*.63);
    c.globalAlpha=.94-night*.4;
    c.drawImage(plants,0,3*sin(t*.67),W,H*878/810);
    c.restore();
    for(const [a,b,p,s] of specks) {
      const x=a*W+16*cos(t*.58+p),y=b*H+11*sin(t*.52+p);
      c.globalAlpha=max(0,sin(p+t*1.3))*(.35+twilight*.27);
      if(s>.94)glow(c,x,y,18,'#ffd263a1');
      oval(c,x,y,s*2.7,s*1.8,'#ffefba');
    }
    if(cat){
      // At the rock the small koi slows, noses up and turns into open water.
      const view=min(W,H*aspect), size=min(.71,view/1270);
      const x=(W-view)/2+min(355,view*.35),y=H*(.49+.072*min(1,max(0,(aspect-.86)*2)));
      const phase=(t+3)%9, angle=phase*tau/9;
      const turn=angle+.49*sin(angle);
      c.save();c.translate(x,y);c.scale(size,size);
      c.globalAlpha=1-night*.18;
      koi(3,t,{angle:turn,x:178+162*cos(turn),y:112*sin(turn)});
      if(phase>4.48 && phase<7.4){
        for(let j=0;j<3;j++){
          const u=(phase-4.48-j*.34)/2.22;
          if(u<=0||u>=1)continue;
          c.globalAlpha=(1-u)**2*.78;
          c.beginPath();c.ellipse(16,0,6+147*u,4+122*u,-.08,0,tau);
          c.strokeStyle='#b4fcff';c.lineWidth=2.1;c.stroke();
          c.beginPath();c.ellipse(16,2,9+147*u,6+122*u,-.08,.2,2.64);
          c.strokeStyle='#06394b';c.lineWidth=3;c.stroke();
        }
      }
      c.globalAlpha=1;
      // A deeper pool in the shadow of the overhanging rock.
      const shade=radial(c,-268,114,273,'#031928ed','#04223a00');
      oval(c,-268,114,290,194,shade,-.21);
      c.globalAlpha=1-night*.24;
      c.drawImage(cat,-478,-102,507,338);
      c.restore();
    }
    for(const [x,y,birth] of rings){
      for(let i=0;i<3;i++){
        const u=(t-birth-i*.2)/2.2;
        if(u<=0||u>=1)continue;
        c.globalAlpha=(1-u)*.8;
        c.beginPath(); c.ellipse(x,y,164*u,124*u,0,0,tau);
        c.strokeStyle='#c8f9f6'; c.lineWidth=3; c.stroke();
      }
    }
    c.globalAlpha=1;
    c.restore();
    return surface;
  }
  frame.ripple=(x,y)=>{
    rings.push([x,y,time]);
    if(rings.length>5)rings.shift();
  };
  return frame;
}
