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
// The last hop, from the last game to the Earth, is a hop like any other. flight.peek: 0 to 1 as the Earth peeks in beside the last game.
// flight.land: 0 at the last game, 1 once the Earth has rolled into the middle and turned to a crescent.
const END=.86,settled=()=>step()*(last()+END);
let shown=null,there=false;const arrive=()=>{flight.land=calm.matches?1:clamp(at-last());flight.peek=calm.matches?1:clamp((at-last()+.5)/.5);
  const map=flight.land>=.6,done=flight.land>=.97;if(map!==shown){shown=map;orbit.classList.toggle('coming',!map)}
  if(done!==there){there=done;dispatchEvent(new CustomEvent('landed',{detail:done}))}}; // tells the page when the dot has reached the seven games
const fit=()=>{D=Math.min(devicePixelRatio||1,1.6);W=document.documentElement.clientWidth;H=cabin.clientHeight||innerHeight;trail=[];space.width=W*D;space.height=H*D;wake()};

const paint=speed=>{ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H);const f=Math.max(W,H)*.55,tail=clamp(speed*2.6,-1.6,1.6);ctx.lineCap='round';
  for(const s of stars){const z=((s.z-cam)%RANGE+RANGE)%RANGE+NEAR,x=W/2+s.x*f/z,y=H/2+s.y*f/z;if(x<-60||x>W+60||y<-60||y>H+60)continue;
    const size=Math.min(3.8,s.r*(.75+1.6/z)),a=clamp((RANGE-z)/3)*clamp((z-NEAR)*3)*.95;
    if(Math.abs(tail)>.012){const zz=Math.max(NEAR,z+tail),g=ctx.createLinearGradient(x,y,W/2+s.x*f/zz,H/2+s.y*f/zz);g.addColorStop(0,`rgba(${s.c},${a*.75})`);g.addColorStop(1,`rgba(${s.c},0)`);
      ctx.strokeStyle=g;ctx.lineWidth=size*.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(W/2+s.x*f/zz,H/2+s.y*f/zz);ctx.stroke()}
    if(size>1.9){const o=size*5,g=ctx.createRadialGradient(x,y,0,x,y,o);g.addColorStop(0,`rgba(${s.c},${a*.38})`);g.addColorStop(1,`rgba(${s.c},0)`);ctx.fillStyle=g;ctx.fillRect(x-o,y-o,o*2,o*2)}
    ctx.fillStyle=`rgba(${s.c},${a})`;ctx.beginPath();ctx.arc(x,y,size*.62,0,7);ctx.fill()}};

// The glowing dot. It rests on a round spot in the title, then leaps in a curve to the spot in the next one,
// lands while that title is still far away, bounces once, and rides in with it.
const ball=$('ball'),OFF=.05,DOWN=.7,tail=[...Array(11)].map(()=>mini.insertBefore(document.createElement('b'),ball));let spots=[],trail=[],px=0,py=0,lean=0;
const measure=()=>{const c=cabin.getBoundingClientRect();spots=[...cabin.children].map(el=>{const t=el.style.transform;el.style.transform='none';const b=el.querySelector('.spot').getBoundingClientRect();el.style.transform=t;
  return{x:b.x+b.width/2-c.x-c.width/2,y:b.y+b.height/2-c.y-c.height/2,s:b.width}})};
// After the last game it leaps onto the first game that has not been played yet, down on the Earth.
const target=()=>{const all=[...document.querySelectorAll('#map .star')],r=(all.find(x=>!x.classList.contains('lit'))||all.at(-1)).getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,s:24}};
const spotAt=(k,d)=>{const p=spots[k],s=1/(1+d*7);return p?{x:W/2+p.x*s,y:H/2+p.y*s,s:p.s*s}:target()};
const leap=()=>{if(!spots.length)return;const i=Math.min(Math.floor(at),last()),f=clamp(at-i),end=i===last(),down=end?.84:DOWN;let p;ball.style.opacity=end&&f>=.97?0:1;
  if(f<=OFF)p=spotAt(i,-f);
  else{const a=spotAt(i,-OFF),b=spotAt(i+1,1-f),u=clamp((f-OFF)/(down-OFF)),v=clamp((f-down)/(1-down)),s=Math.max(b.s,10);
    const high=Math.min(H*.34,Math.min(a.y,b.y)-H*.08+Math.abs(a.y-b.y)/2),side=end?0:(i%2?-1:1)*Math.min(W*.16,190);
    p={x:a.x+(b.x-a.x)*u+Math.sin(Math.PI*u)*side,y:a.y+(b.y-a.y)*u-4*Math.max(high,H*.12)*u*(1-u),s:a.s+(s-a.s)*u};
    if(v>0){p.y-=4*b.s*1.5*clamp(v/.55)*(1-clamp(v/.55));p.s=b.s+(s-b.s)*(1-v)}}
  const dx=p.x-px,dy=p.y-py,fast=Math.hypot(dx,dy),pull=Math.min(.45,fast*.012);px=p.x;py=p.y;if(fast>1.5)lean=Math.atan2(dy,dx);
  ball.style.transform=`translate(${p.x}px,${p.y}px) rotate(${lean}rad) scale(${p.s/40*(1+pull)},${p.s/40*(1-pull*.6)}) rotate(${-lean}rad)`;
  trail.unshift({...p,on:fast>1.2});trail.length=Math.min(trail.length,22);
  tail.forEach((b,n)=>{const q=trail[n*2+1],k=1-(n*2+1)/22;b.style.opacity=q&&q.on?k*k*.4:0;if(q)b.style.transform=`translate(${q.x}px,${q.y}px) scale(${q.s/40*k*.8})`})};

const stops=()=>{[...cabin.children].forEach((el,k)=>{const d=k-at,z=1+d*7,seen=d<.85&&z>.22;el.inert=!seen;if(!seen){el.style.opacity=0;el.style.pointerEvents='none';return}
    el.style.opacity=d>0?clamp((.8-d)/.55):clamp(1+d*11);el.style.transform=`scale(${1/z})`;el.style.pointerEvents=Math.abs(d)<.05?'auto':'none'});
  mini.classList.toggle('away',at>last()+.3);leap();
  const k=at>last()+.5?'orbit':Math.min(Math.round(at),last());
  if(k!==now){now=k;mini.querySelectorAll('button').forEach(b=>b.dataset.stop===String(k)?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))}};

// Glide towards where the scroll says to be. TOP is the fastest it flies, in games per second, unless you jump far away.
const GLIDE=4.2,TOP=.75;
const tick=time=>{frame=0;const dt=Math.min(.12,Math.max(.001,(time-clock)/1000));clock=time;const beat=dt*60,ease=1-Math.exp(-dt*GLIDE);
  const goal=place(scrollY),before=cam,far=Math.abs(goal-at),most=dt*(far>1.2?Math.max(TOP,far*1.4):Math.max(at,goal)>last()+.001?TOP*.72:TOP);at+=clamp((goal-at)*ease,-most,most);if(far<.0004)at=goal;
  cam+=(at-was)*3.2+.0016*beat;was=at;
  paint((cam-before)/beat-.0016);arrive();stops();wake()};
const wake=()=>{if(!frame&&!home.hidden&&!document.hidden&&!calm.matches)frame=requestAnimationFrame(tick)};
const still=()=>{if(calm.matches){at=0;paint(0);cabin.firstElementChild.style.cssText=''}};

let aim=null; // where a jump is heading, so that a slow device cannot stop it halfway
const spot=k=>k==='orbit'?(calm.matches?landing.offsetTop:settled()):k*step();
const jump=k=>{const y=spot(k);aim=k;scrollTo({top:y,behavior:calm.matches?'auto':'smooth'})};
home.addEventListener('click',e=>{const b=e.target.closest('[data-stop]');if(b)jump(b.dataset.stop==='orbit'?'orbit':+b.dataset.stop)});
// Dot to dot: if you stop scrolling in the empty space between two games, carry on to the next one.
let idle=0,lastY=0,way=1,touch=false;
const settle=()=>{if(touch||home.hidden||calm.matches)return;
  if(aim!=null){if(Math.abs(scrollY-spot(aim))>2)return jump(aim);aim=null}
  const t=scrollY/step(),n=Math.round(t);if(t>=last()+END-.004||Math.abs(t-n)<=HOLD&&n<=last())return;
  if(t>last())jump(way>0||t>last()+1-HOLD?'orbit':last());else jump(way>0?Math.ceil(t):Math.floor(t))};
const later=()=>{clearTimeout(idle);idle=setTimeout(settle,220)};
addEventListener('scroll',()=>{if(scrollY!==lastY)way=scrollY>lastY?1:-1;lastY=scrollY;later()},{passive:true});
for(const e of['wheel','touchstart','pointerdown','keydown'])addEventListener(e,()=>aim=null,{passive:true,capture:true});
addEventListener('touchstart',()=>touch=true,{passive:true});for(const e of['touchend','touchcancel'])addEventListener(e,()=>{touch=false;later()},{passive:true});
// Arrow keys go one stop on or back. Once you reach the Earth, up and down scroll as usual.
addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d||(e.key==='ArrowDown'&&scrollY>=settled()-9)||(e.key==='ArrowUp'&&scrollY>settled()+9)||home.hidden||calm.matches||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.preventDefault();
  const here=Math.round(scrollY/step()),to=clamp(here+d,0,last()+1);jump(to>last()?'orbit':to)});
document.addEventListener('visibilitychange',wake);addEventListener('resize',()=>{size();fit();still()});calm.addEventListener('change',()=>{size();still();wake()});
document.fonts?.ready.then(()=>measure());document.fonts?.addEventListener?.('loadingdone',()=>measure());
const size=()=>{measure();orbit.style.setProperty('--foot',document.querySelector('footer').offsetHeight+'px');const tall=orbit.offsetHeight,from=step()*(last()-.7),to=settled()+tall; // the Earth's section lies over the end of the flight, so both can be seen at once
  track.style.height=calm.matches?'':to+'px';landing.style.marginTop=calm.matches?'':from-to+'px';landing.style.height=calm.matches?'':to-from+'px'};
// Called by the page each time the menu opens. y is where to come back to, or null for the Earth.
window.flight={land:0,peek:0,open(y){now=-1;there=false;shown=null;aim=null;size();fit();scrollTo(0,y??(calm.matches?landing.offsetTop:settled()));at=was=place(scrollY);arrive();still();wake()}};
}
