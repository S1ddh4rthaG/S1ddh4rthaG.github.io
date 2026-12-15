// Six small copperplate studies. Geometry is in the valley's 512 × 340 space.
// The plates are drawn once per cache entry, independently of the motion loop.
function projectPrint(c, id, hour) {
  const {sin,cos,PI,exp,abs,sqrt,max,min}=Math;
  const tau=PI*2, bell=x=>exp(-x*x);
  let seed=1573+id;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const night=hour===2;
  const paper='#02050c';
  const [white,amber,rust,blue,shade]=[
    ['#fff4cf','#ffcb72','#cf6d32','#99dff8','#346794'],
    ['#fff3ce','#ffb65f','#cb5035','#b8b7fd','#53538a'],
    ['#e6f7ff','#ffcb86','#bc612c','#90c6ff','#354f91']
  ][hour];
  c.save();
  c.scale(c.canvas.width/512,c.canvas.height/340);
  c.fillStyle=paper;
  c.fillRect(0,0,512,340);
  c.lineJoin=c.lineCap='round';
  function path(d,fill,stroke,width=.6) {
    const p=typeof d==='string'?new Path2D(d):d;
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
    return p;
  }
  function poly(points,fill,stroke,width) {
    const p=new Path2D();
    for(const [x,y] of points)p.lineTo(x,y);
    if(fill)p.closePath();
    return path(p,fill,stroke,width);
  }
  function line(x,y,X,Y,col,width=.5) {poly([[x,y],[X,Y]],null,col,width)}
  function oval(x,y,a,b,fill,stroke,width=.5,angle=0) {
    const p=new Path2D();p.ellipse(x,y,a,b,angle,0,tau);
    return path(p,fill,stroke,width);
  }
  function field(x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'#00000000');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function spark(x,y,r,col) {
    path('M'+x+' '+(y-r)+'l'+r*.16+' '+r*.84+' '+r*.74+' '+r*.16+' -'+r*.74+' '+r*.16+' -'+r*.16+' '+r*.84+' -'+r*.16+' -'+r*.84+' -'+r*.74+' -'+r*.16+' '+r*.74+' -'+r*.16+'Z',col);
  }
  function hatch(p,col,step=3,tilt=.4) {
    c.save();c.clip(p);
    c.beginPath();
    for(let x=-240;x<740;x+=step){c.moveTo(x,0);c.lineTo(x+340*tilt,340)}
    c.strokeStyle=col;c.lineWidth=.5;c.stroke();c.restore();
  }
  function sun(x,y,r) {
    const light=night?blue:amber;
    field(x,y,r*2.3,light+'35');
    for(const k of [1.03,1.13,1.48])oval(x,y,r*k,r*k,null,light+'65',.45);
    for(let j=-r;j<r;j+=2.1) {
      const extent=sqrt(r*r-j*j);
      const indent=night?sqrt(max(0,r*r-(j+r*.25)**2))-.46*r:-extent;
      const start=night?max(-extent,indent):-extent;
      if(start<extent)line(x+start,y+j,x+extent,y+j,j<0?white:light,1.28-.65*j/r);
    }
    for(let i=0;i<130;i++) {
      const a=i*tau/130,d=r*1.22;
      const b=d+(i%5===0?6:1.2);
      line(x+cos(a)*d,y+sin(a)*d,x+cos(a)*b,y+sin(a)*b,light+'97',.55);
    }
  }
  function pine(x,y,h,col) {
    line(x,y,x,y-h,col,.65);
    for(let i=0;i<32;i++){
      const b=i/35, s=(.4+rand()*.6)*h*b*.26;
      line(x,y-h+b*h*.8,x+(i%2?1:-1)*s,y-h+b*h*.8+s*.72,col,.5+rand()*.7);
    }
  }

  // Broken dots and star points are seeded, so they never crawl during a fade.
  field(243,164,229,shade+'65');
  for(let j=0;j<102;j++)for(let i=0;i<148;i++) {
    const x=(i+j%2*.5)*3.5,y=j*3.5;
    const l=1.18*bell((x-245)/167)*bell((y-155)/106)*(.6+.4*sin(x/48+y/16));
    if(l>.11)oval(x,y,l,l,blue+'63');
  }
  for(let i=0;i<720;i++){
    const x=rand()*512,y=rand()*320,r=rand();
    c.fillStyle=(i%3?blue:amber)+(night?'aa':'77');
    c.fillRect(x,y,r,r);
    if(i%34===0)spark(x,y,1+rand()*3.6,white);
  }

  // Hearing test. The same curve becomes a distant ridge, then its echo.
  function sound() {
    sun(251,135,64);
    for(let j=0;j<51;j++){
      const k=j/50, points=[];
      for(let x=0;x<513;x+=1.8) {
        const u=x-253;
        const hills=70*bell((u+90-30*k)/52)+49*bell((u-65-42*k)/43)+29*bell((u-135)/68);
        const ripple=sin(x/16+j*.06)*7+sin(x/6+j*.08)*3+sin(x/2.6+j*.1)*1.7;
        points.push([x,186+k*55-(hills+ripple)*(1-k*.84)-19*cos(k*8+x/41)]);
      }
      const color=j<13?amber:j<26?blue:shade;
      poly([[0,340],...points,[512,340]],paper);
      poly(points,null,color+(j%5===0?'dc':'92'),j%5===0?.82:.44);
    }
    for(let i=0;i<2200;i++) {
      const x=rand()*512,y=211+rand()*114;
      const u=abs(x-253)/(1+(y-200)*.005);
      const k=bell((y-240)/52)*rand();
      c.globalAlpha=k;
      line(x,y,x+rand()*9,y,u<rand()*56?amber:blue,.65);
    }
    c.globalAlpha=1;
    for(let i=0;i<55;i++){
      const x=rand()*512;
      if(abs(x-250)>130)pine(x,222+rand()*17,9+rand()*28,shade);
    }
    for(let i=0;i<6;i++){
      const x=305+12*i, y=96-5*i+sin(i*4)*4;
      path('M'+x+' '+y+'q4 -1 6 2q1 -4 6 -5',null,white,.9);
    }
  }

  // A height field projected onto the editor's isometric grid.
  function terrain() {
    sun(310,111,45);
    function point(u,v) {
      const h=(76*bell((u-.24)*3.6)*bell((v-.35)*3.8)+
        65*bell((u-.63)*4)*bell((v-.24)*4)+27*bell((u-.85)*6)*bell((v-.65)*4));
      return [252+163*(u-v),118+82*(u+v)-h*(.97+.06*sin(34*u)+.05*cos(v*45))];
    }
    for(let i=0;i<=66;i++){
      const u=i/66,points=[];
      for(let j=0;j<=66;j++)points.push(point(u,j/66));
      poly([...points,[points.at(-1)[0],320],[points[0][0],320]],paper);
      poly(points,null,i%6===0?white:blue+'a2',i%6===0?.85:.5);
    }
    for(let i=0;i<=33;i++){
      const points=[];
      for(let j=0;j<=66;j++)points.push(point(j/66,i/33));
      poly(points,null,blue+'72',.44);
    }
    for(let i=0;i<180;i++){
      const u=rand(),v=rand();
      if(v>.52 && u<.86 && abs(v-u)>.16)pine(...point(u,v),8+rand()*21,rand()>.6?amber:'#5f96b8');
    }
    for(const side of [0,1]){
      const edge=[];
      for(let j=0;j<=80;j++){
        const [x,y]=side?point(1,j/80):point(j/80,1);
        edge.push([x,y]);line(x,y,x,y+14+rand()*11,blue+'75',.7);
      }
      poly(edge,null,amber,1.2);
    }
    for(const [x,y] of [[89,200],[415,200],[252,282]]){
      c.setLineDash([1.5,3]);line(x,y,x,y-127,white+'99');c.setLineDash([]);
      spark(x,y-127,4,amber);
    }
    path('M250 189l-5 -30 24 18 -11 2 6 10 -7 3 -5 -10Z',paper,white,1.4);
  }

  // A fox with a pointed muzzle, black stockings and a white-tipped brush.
  function fox() {
    sun(278,151,90);
    for(let j=0;j<18;j++){
      const pts=[];
      for(let x=0;x<=512;x+=3)pts.push([x,251+sin(x/45+j*.09)*9+sin(x/19)*2+j*2.8]);
      poly(pts,null,(j===0?amber:shade)+'aa');
    }
    for(let i=0;i<115;i++){
      const x=79+rand()*345,y=249+sin(x/45)*9;
      line(x,y,x+(rand()-.5)*7,y-rand()**3*26,blue+'a0');
    }
    const tail=path('M271 249Q214 289 145 249Q106 225 78 246Q104 204 153 217Q196 228 222 204Z','#913817',amber,1);
    hatch(tail,amber,1.6,-.9);
    path('M78 246Q98 208 150 217L130 221 147 229 126 228 137 242Q104 227 78 246',white);
    const body=path('M201 237Q187 215 228 182L264 151 274 120 275 89 293 106 309 80 314 116 325 130 359 138 337 151 310 156 289 189 278 222 290 247 300 254 253 254 248 247Q213 256 201 237Z','#b95122',amber,1.1);
    hatch(body,amber,2,.64);
    poly([[199,231],[228,182],[264,151],[244,205]],rust,amber);
    poly([[264,151],[275,89],[291,117],[276,168],[244,205]],'#e48232',amber);
    poly([[309,80],[314,116],[296,110]],'#33172a',amber);
    poly([[275,89],[288,114],[278,126]],paper);
    poly([[314,116],[325,130],[359,138],[311,142],[287,130]],'#f49442');
    poly([[359,138],[336,151],[309,157],[286,202],[281,171],[289,135],[311,142]],white);
    poly([[308,129],[320,130],[317,134]],paper);
    oval(316,131,1.3,1.3,white);
    poly([[349,136],[360,137],[355,143]],paper);
    path('M299 168L278 222 290 247 303 253 277 254 264 219Z',paper,amber);
    path('M255 205L261 250 273 254 251 254 244 216Z',paper,amber);
    path('M200 232Q222 190 251 211L234 241 253 249Q202 260 200 232Z','#96381b',amber);
    for(let i=0;i<120;i++){
      const a=rand()*PI*.8,x=232-31*cos(a),y=230-22*sin(a);
      line(x,y,x-3-rand()*9,y+rand()*7,amber+'a8',.6);
    }
    poly([[358,133],[374,111],[362,92],[395,69],[413,92]],null,blue, .6);
    for(const [x,y] of [[374,111],[362,92],[395,69],[413,92]])spark(x,y,4,white);
  }

  // A striped awning over an open shop, drawn on the same isometric axes.
  function shop() {
    sun(328,123,58);
    for(let i=-8;i<=8;i++){
      line(77+10*i,208-5*i,255+10*i,297-5*i,shade);
      line(255+10*i,297+5*i,433+10*i,208+5*i,shade);
    }
    const side=poly([[132,128],[240,175],[240,272],[132,223]],paper,blue);
    hatch(side,shade,3,0);
    poly([[240,175],[359,124],[359,220],[240,272]],paper,amber);
    poly([[121,127],[243,75],[369,124],[240,181]],'#1b2d49',amber,1.2);
    poly([[136,126],[243,83],[351,124],[240,171]],paper,blue);
    for(let i=0;i<12;i++)line(136+i*9,126-i*3.6,240+i*9,171-i*3.8,shade);
    for(let i=0;i<3;i++){
      const x=146+i*30,y=154+i*13;
      const p=poly([[x,y],[x+20,y+9],[x+20,y+52],[x,y+43]],'#71361d',amber);
      hatch(p,amber,2,.5);
      line(x+10,y+5,x+10,y+47,paper,1.4);
      line(x,y+18,x+20,y+27,paper,1.4);
    }
    const window=poly([[251,186],[307,162],[307,221],[251,245]],rust,amber);
    hatch(window,amber,2,-.5);
    for(let i=0;i<4;i++)line(255+15*i,187-6.4*i,255+15*i,244-6.4*i,paper,1.6);
    line(251,213,307,189,paper,2);
    poly([[315,156],[347,143],[347,224],[315,238]],'#122642',amber);
    oval(322,209,1.6,1.6,white);
    for(let i=0;i<10;i++){
      const x=240+i*12,y=175-i*5.1;
      const col=i%2?rust:white;
      poly([[x,y],[x+12,y-5.1],[x+36,y+14],[x+24,y+19]],col,amber);
      path('M'+(x+24)+' '+(y+19)+'l12 -5v7q-6 14 -12 5Z',i%2?'#8d341d':amber,white);
    }
    for(const [x,y] of [[126,238],[384,225]]){
      poly([[x-10,y-15],[x+10,y-15],[x+6,y],[x-6,y]],paper,amber);
      line(x,y-16,x,y-56,white,1.4);
      for(let j=0;j<100;j++){
        const a=rand()*tau,r=sqrt(rand());
        oval(x+15*r*cos(a),y-54+24*r*sin(a),1.6,1.6,j%5?blue:amber);
      }
    }
  }

  // An exploded game cartridge, with a voxel landscape on the lid.
  function cartridge() {
    const iso=(x,y,z)=>[253+(x-y)*12,238+(x+y)*5.7-z];
    function block(x,y,z,w,h,d,col) {
      const a=iso(x,y,z),b=iso(x+w,y,z),e=iso(x,y+h,z),f=iso(x+w,y+h,z);
      const B=iso(x+w,y,z-d),E=iso(x,y+h,z-d),F=iso(x+w,y+h,z-d);
      const left=poly([e,f,F,E],paper,col);
      hatch(left,col+'91',2,.3);
      poly([b,f,F,B],paper,col);
      poly([a,b,f,e],paper,col);
    }
    for(let k=0;k<3;k++) {
      const z=18+38*k, col=[blue,amber,white][k];
      block(-5,-5,z,10,10,10,col);
      for(let i=-5;i<=5;i++) {
        line(...iso(i,-5,z),...iso(i,5,z),col+'70');
        line(...iso(-5,i,z),...iso(5,i,z),col+'70');
      }
    }
    for(let x=-4;x<=3;x++) for(let y=-4;y<=3;y++){
      const height=Math.round(7*bell((x+1)/2.4)*bell((y+1)/2.3)+rand()*1.9);
      if(height>1)block(x,y,94+height*9,1,1,height*9,height>6?white:height>3?amber:blue);
    }
    for(let i=0;i<22;i++){
      const a=rand()*tau,x=9*cos(a),y=9*sin(a);
      block(x,y,82+rand()*73,.35,.35,5,i%3?blue:amber);
    }
    for(const a of [-.38,-.45])oval(253,164,180,38,null,blue+'97',.5,a);
  }

  // Two interlocking bundles of signatures, one for each network.
  function weave() {
    for(let j=0;j<2;j++) {
      const col=j?blue:amber;
      const offset=j?1:-1;
      for(let k=0;k<63;k++) {
        const a=k*tau/63;
        const pts=[];
        for(let n=0;n<=260;n++) {
          const t=tau*n/260,r=78+24*cos(3*t+a);
          const x=251+offset*(61+r*cos(t));
          const y=170+sin(t)*r*.82+24*sin(a+3*t)+offset*(x-250)*.21;
          pts.push([x,y]);
        }
        c.setLineDash(k%6===0?[]:[.5,2.7]);
        poly(pts,null,col+(k%6===0?'9b':'da'),k%6===0?.48:.87);
      }
      c.setLineDash([]);
      oval(251+offset*69,175,115,115,null,col+'59');
      spark(251+offset*69,175,7,white);
    }
    for(let i=0;i<46;i++){
      const a=i*tau/46,x=251+196*cos(a),y=175+132*sin(a);
      c.fillStyle=blue+'ad';c.font='6px monospace';
      c.fillText(rand()<.5?'1':'0',x,y);
    }
  }
  [sound,terrain,fox,shop,cartridge,weave][id]();
  c.restore();
}

const sketch = document.querySelector('.sketch');
if (sketch) {
  const subjects = ['dhwani-sarathi','botanixcraft','fox-tagger','areonmart','bnbcraft','sudoaptos'];
  const subject = subjects.indexOf(sketch.dataset.project);
  let hour;
  try { hour = sessionStorage.getItem('valley-light') } catch {}
  if (subject >= 0) {
    projectPrint(sketch.getContext('2d'), subject, hour === 'Moonlight' ? 2 : hour === 'Daylight' ? 0 : 1);
  }
}
