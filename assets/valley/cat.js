// Back view. Shoulders, haunches, ears and tail share one seated pose.
function tabby(c,t,night){
  const {sin,cos,PI}=Math;
  const rim='#ffe489';
  function oval(x,y,a,b,color,angle=0){
    c.beginPath();c.ellipse(x,y,a,b,angle,0,PI*2);c.fillStyle=color;c.fill();
  }
  function shape(d,color,stroke,w=1){
    const p=new Path2D(d);
    if(color){c.fillStyle=color;c.fill(p)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
  }
  function line(x,y,a,b,color,width){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  function gradient(x1,y1,x2,y2,...colors){
    const g=c.createLinearGradient(x1,y1,x2,y2);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  c.save();c.translate(912,799);c.scale(.945,.958);c.lineCap='round';
  const shadow=c.createRadialGradient(0,0,2,0,0,87);
  shadow.addColorStop(0,'#080d1bdd');shadow.addColorStop(1,'#09051400');
  oval(2,-1,87,13,shadow);
  // A low, curved tail with a small delayed flick at the tip.
  const swish=.5+.5*sin(1.24*t);
  const flick=(swish**5)*sin(3.72*t);
  const knots=[];
  for(let i=0;i<=48;i++){
    const u=i/48, k=Math.pow(u,3);
    const x=5+146*u-24*k*swish;
    const y=-14+22*sin(u*2.9)+k*(sin(u*5+t*.92)*8-20*swish-14*flick);
    knots.push([x,y]);
  }
  for(let i=1;i<knots.length;i++){
    const [x,y]=knots[i-1],[a,b]=knots[i],u=i/48;
    const r=17+4*sin(u*PI)-8*u**5;
    line(x+1,y+4,a+1,b+4,'#24161d',r+1);
    line(x,y,a,b,i>45?'#ffca72':i%7<3?'#863217':'#db651a',r);
    line(x,y-r*.35,a,b-r*.35,i%7<3?'#ac4b16':'#fb9d30',r*.34);
    line(x,y-r*.48,a,b-r*.48,rim,1.6);
  }
  const fur=gradient(-43,-60,43,-66,'#f69021','#af3e0e','#783018','#b3440c','#f5831a','#ffcf55');
  const stripe='#67271baa';
  shape('M-17 -108 Q-31 -95 -29 -78 Q-30 -60 -40 -42 Q-53 -9 -29 -4 Q-15 1 15 -1 Q50 0 46 -30 Q45 -41 36 -55 Q31 -64 30 -84 Q29 -98 18 -108Z',fur,'#602315',1.8);
  // The spine and broken mackerel markings narrow towards the neck.
  shape('M-5 -101 Q-9 -66 -3 -28 L-5 -8 Q5 -27 4 -54 L3 -100Z','#63201899');
  for(const side of [-1,1]){
    c.save();c.scale(side,1);
    for(let j=0;j<7;j++){
      c.save();c.translate(0,-94+j*11+(side>0?4:0)+2*sin(j*22));c.scale(.68+.055*j+.12*cos(j*19.4),.74+.25*sin(j*27.1));
      shape('M-1 -3 Q14 -5 33 10 Q20 6 11 5 L14 10 Q7 5 0 3Z',stripe);
      c.restore();
    }
    c.restore();
  }
  for(const side of [-1,1]){
    c.save();c.scale(side,1);
    const leg=gradient(9,-19,45,-45,'#753124','#c64e0c','#fa8a13');
    shape('M19 -4 Q8 -31 24 -50 Q34 -59 42 -46 Q56 -22 40 -6 L33 -4Z',leg);
    shape('M21 -38 Q32 -47 44 -38 Q36 -40 23 -34 M19 -25 Q32 -33 46 -26 Q35 -27 22 -22 M23 -16 Q30 -21 42 -18 Q31 -18 25 -12Z',stripe);
    shape('M21 -107 Q30 -100 31 -79 Q31 -60 42 -48 Q49 -35 46 -24',null,side===1?rim:'#fd911e',2.1);
    for(let i=0;i<38;i++){
      const x=29+14*Math.pow(i/38,2),y=-92+i*1.45;
      line(x,y,x+2+sin(i*2.4)*3,y+6,side===1?'#ffe884a7':'#fc94258a',1.3);
    }
    c.restore();
  }
  c.save();
  c.translate(-1+2*sin(t*.58),-120+1.65*sin(t*1.7));
  c.rotate(.038*sin(t*1.08)+.036*sin(t*.6));
  for(const side of [-1,1]){
    c.save();c.scale(side,1);c.translate(18,-9);
    c.rotate(.09+.38*Math.pow(Math.max(0,cos(t*2.05+side)),21));
    shape('M-14 -3 Q-12 -13 10 -30 Q14 -30 13 -8 Q13 2 9 9Z',gradient(-8,-22,14,-2,'#fd9e33','#ac3c16','#f27922'),rim,1.8);
    shape('M-4 -6 Q0 -14 8 -21 L6 -2Z','#89301988');
    c.restore();
  }
  const crown=gradient(-33,-5,30,-18,'#ee8222','#923012','#cb4809','#ffa82e');
  shape('M-30 -9 Q-16 -27 4 -24 Q24 -24 31 -9 L32 3 L37 10 L31 9 L35 15 L27 14 L29 20 Q17 22 10 26 L-4 24 L-16 27 L-14 24 L-30 21 L-27 16 L-37 13 L-31 9 L-36 3 L-32 3Z',crown);
  shape('M-20 -18 Q-18 -6 -10 3 L-14 -21 M-7 -23 Q-5 -9 0 1 L1 -24 M9 -22 L7 -2 Q14 -10 15 -21 M-29 -3 Q-15 0 -8 10 L-28 5 M29 -5 Q16 -1 11 9 L30 1 M-24 13 Q0 19 24 12 Q11 23 7 21 L-8 22Z',stripe);
  shape('M-22 -18 Q2 -30 22 -17 M29 -10L34 2 L37 8 L33 9 L36 16 L29 14',null,rim,2.2);
  for(let i=0;i<3;i++){
    line(30,6+i*3,46,2+i*7,'#ffdc97bd',1);
    line(-30,6+i*3,-45,1+i*8,'#ffc492a3',1);
  }
  c.restore();
  c.restore();
}

