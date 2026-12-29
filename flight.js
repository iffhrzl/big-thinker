// The flight: scrolling moves you forward through the stars, past one game at a time, until you reach the Earth.
{
const $=i=>document.getElementById(i),home=$('home'),track=$('flight'),cabin=$('cabin'),mini=$('mini'),orbit=$('orbit'),landing=$('landing'),space=$('space');
const ctx=space.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const HOLD=.19;                              // part of each step, at both ends, where the game stays still in front of you
const step=()=>innerHeight*2.4,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const last=()=>cabin.children.length-1;
const place=y=>{const t=clamp(y/step(),0,last()+1),i=Math.floor(t),f=clamp((t-i-HOLD)/(1-2*HOLD));return i+f*f*(3-2*f)};

const RANGE=10,NEAR=.12,stars=Array.from({length:innerWidth<700?320:620},()=>{const big=Math.random()<.13;
  return{x:(Math.random()-.5)*9,y:(Math.random()-.5)*7,z:Math.random()*RANGE,r:big?1.5+Math.random():.45+Math.random()*.7,c:Math.random()<.12?'255,226,150':Math.random()<.3?'170,200,255':'255,250,235'}});
let W=0,H=0,D=1,cam=0,at=0,was=0,frame=0,now=-1,clock=0;
// The landing: 0 before the Earth shows, 1 once it has rolled in, turned to a crescent and settled.
const PIN=2.8,settled=()=>landing.offsetTop+innerHeight*PIN;
const land=y=>calm.matches?1:clamp((y-landing.offsetTop+innerHeight*.45)/(innerHeight*(PIN+.3)));
const arrive=()=>orbit.classList.toggle('coming',flight.land<.78);
const fit=()=>{D=Math.min(devicePixelRatio||1,1.6);W=innerWidth;H=innerHeight;space.width=W*D;space.height=H*D;wake()};

const paint=speed=>{ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H);const f=Math.max(W,H)*.55,tail=clamp(speed*2.6,-1.6,1.6);ctx.lineCap='round';
  for(const s of stars){const z=((s.z-cam)%RANGE+RANGE)%RANGE+NEAR,x=W/2+s.x*f/z,y=H/2+s.y*f/z;if(x<-60||x>W+60||y<-60||y>H+60)continue;
    const size=Math.min(3.8,s.r*(.75+1.6/z)),a=clamp((RANGE-z)/3)*clamp((z-NEAR)*3)*.95;
    if(Math.abs(tail)>.012){const zz=Math.max(NEAR,z+tail),g=ctx.createLinearGradient(x,y,W/2+s.x*f/zz,H/2+s.y*f/zz);g.addColorStop(0,`rgba(${s.c},${a*.75})`);g.addColorStop(1,`rgba(${s.c},0)`);
      ctx.strokeStyle=g;ctx.lineWidth=size*.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(W/2+s.x*f/zz,H/2+s.y*f/zz);ctx.stroke()}
    if(size>1.9){const o=size*5,g=ctx.createRadialGradient(x,y,0,x,y,o);g.addColorStop(0,`rgba(${s.c},${a*.38})`);g.addColorStop(1,`rgba(${s.c},0)`);ctx.fillStyle=g;ctx.fillRect(x-o,y-o,o*2,o*2)}
    ctx.fillStyle=`rgba(${s.c},${a})`;ctx.beginPath();ctx.arc(x,y,size*.62,0,7);ctx.fill()}};

const stops=()=>{[...cabin.children].forEach((el,k)=>{const d=k-at,z=1+d*7,seen=d<.85&&z>.22;el.style.visibility=seen?'visible':'hidden';if(!seen)return;
    el.style.opacity=d>0?clamp((.8-d)/.55):clamp(1+d*11);el.style.transform=`scale(${1/z})`;el.style.pointerEvents=Math.abs(d)<.05?'auto':'none'});
  mini.classList.toggle('away',flight.land>.78);mini.style.setProperty('--go',((Math.min(at,last())+flight.land)/(last()+1)).toFixed(4));
  const k=flight.land>.12?'orbit':Math.min(Math.round(at),last());
  if(k!==now){now=k;mini.querySelectorAll('button').forEach(b=>b.dataset.stop===String(k)?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}};

// Glide towards where the scroll says to be. TOP is the fastest it flies, in games per second, unless you jump far away.
const GLIDE=4.2,TOP=.75;
const tick=time=>{frame=0;const dt=Math.min(.05,Math.max(.001,(time-clock)/1000));clock=time;const beat=dt*60,ease=1-Math.exp(-dt*GLIDE);
  const goal=place(scrollY),before=cam,far=Math.abs(goal-at),most=dt*(far>1.2?Math.max(TOP,far*1.4):TOP);at+=clamp((goal-at)*ease,-most,most);if(far<.0004)at=goal;
  cam+=(at-was)*3.2+.0016*beat;const beyond=clamp((scrollY-track.offsetHeight+innerHeight)/innerHeight);cam+=beyond*.0006*beat;was=at;
  const l=land(scrollY);flight.land+=(l-flight.land)*ease;if(Math.abs(l-flight.land)<.0005)flight.land=l;
  paint((cam-before)/beat-.0016);stops();arrive();wake()};
const wake=()=>{if(!frame&&!home.hidden&&!document.hidden&&!calm.matches)frame=requestAnimationFrame(tick)};
const still=()=>{if(calm.matches){at=0;paint(0);cabin.firstElementChild.style.cssText=''}};

const jump=k=>{const y=k==='orbit'?(calm.matches?landing.offsetTop:settled()):k*step();scrollTo({top:y,behavior:calm.matches?'auto':'smooth'})};
home.addEventListener('click',e=>{const b=e.target.closest('[data-stop]');if(b)jump(b.dataset.stop==='orbit'?'orbit':+b.dataset.stop)});
// Dot to dot: if you stop scrolling in the empty space between two games, carry on to the next one.
let idle=0,lastY=0,way=1,touch=false;
const settle=()=>{if(touch||home.hidden||calm.matches)return;const t=scrollY/step();if(t<last()&&Math.abs(t-Math.round(t))>HOLD)jump(way>0?Math.ceil(t):Math.floor(t))};
const later=()=>{clearTimeout(idle);idle=setTimeout(settle,220)};
addEventListener('scroll',()=>{if(scrollY!==lastY)way=scrollY>lastY?1:-1;lastY=scrollY;later()},{passive:true});
addEventListener('touchstart',()=>touch=true,{passive:true});for(const e of['touchend','touchcancel'])addEventListener(e,()=>{touch=false;later()},{passive:true});
// Left and right arrow keys go one stop back or on.
addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||home.hidden||calm.matches||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.preventDefault();
  const here=scrollY>landing.offsetTop-innerHeight*.45?last()+1:Math.round(scrollY/step()),to=clamp(here+d,0,last()+1);jump(to>last()?'orbit':to)});
document.addEventListener('visibilitychange',wake);addEventListener('resize',()=>{size();fit();still()});calm.addEventListener('change',()=>{size();still();wake()});
const size=()=>{landing.style.height=calm.matches?'':orbit.offsetHeight+innerHeight*(PIN+.12)+'px';track.style.height=calm.matches?'':step()*(last()+.78)+innerHeight+'px'};
// Called by the page each time the menu opens. y is where to come back to, or null for the Earth.
window.flight={land:0,open(y){now=-1;size();fit();scrollTo(0,y??(calm.matches?landing.offsetTop:settled()));at=was=place(scrollY);flight.land=land(scrollY);arrive();still();wake()}};
}
