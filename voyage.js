// The result screen: the glowing dot launches from Earth and hops from planet to planet. The score decides where it lands.
{
// The flat drawings below only show on a device that can't run planets.js.
const ball=(id,r,base,shade,extra='')=>`<clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${base}"/><g clip-path="url(#${id})">${extra}<path d="M${r*.25} ${-r*1.2}A${r*1.25} ${r*1.25} 0 0 1 ${-r*.9} ${r*.95}L${-r} ${r*1.4}H${r*1.4}V${-r*1.2}z" fill="${shade}" opacity=".38"/></g>`;
// r is each world's size on wide screens. from says which score reaches it, one list per game (Moon, the first stop, only needs 1).
const worlds=[
 {name:'Earth',r:34,line:'Still on the launch pad. Give it another go.',art:r=>ball('wE',r,'#3f7df0','#0a1a5c',`<path d="M-26-30q20-8 26 4t-10 14-8 16-12-4-6-14zM8 2q16-6 24 4t-8 22-16-2-4-12-4-8z" fill="#4fc07a"/><path d="M-34 8q14-6 26 0t22-2M-10-22q12-4 22 1" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/>`)},
 {name:'the Moon',r:20,line:'One small hop for a dot.',art:r=>ball('wM',r,'#d9dbe6','#3a3f66',`<g fill="#b4b8cb"><circle cx="-7" cy="-6" r="5"/><circle cx="6" cy="4" r="3.6"/><circle cx="-5" cy="9" r="3"/><circle cx="8" cy="-10" r="2.6"/></g>`)},
 {name:'Mars',r:27,line:'Red dust, new record. A solid flight.',art:r=>ball('wR',r,'#e4633b','#5c1409',`<path d="M-14-27q14 8 28 0v-6h-28z" fill="#fff" opacity=".9"/><path d="M-30-4q16-8 28 0t30-3v9q-16 6-30 0t-28 3z" fill="#c24a27"/><circle cx="-8" cy="14" r="4.5" fill="#c24a27"/><circle cx="8" cy="-10" r="3" fill="#c24a27"/>`)},
 {name:'Jupiter',r:50,line:'The biggest planet, for a big thinker.',art:r=>ball('wJ',r,'#f0cfa0','#5a2c14',`<g fill="#cf8d5b"><path d="M-52-30q50 8 104 0v10q-52 8-104 0z"/><path d="M-52 4q50 8 104 0v14q-52 8-104 0z"/></g><path d="M-52-10q50 7 104 0v7q-52 7-104 0zM-52 28q50 7 104 0v7q-52 7-104 0z" fill="#e3ae7b"/><ellipse cx="14" cy="13" rx="12" ry="7.5" fill="#d9502f"/>`)},
 {name:'Saturn',r:36,line:'Rings and all. Hardly anyone flies this far.',art:r=>`<g transform="rotate(-16)"><path d="M-70 0A70 19 0 0 1 70 0" fill="none" stroke="#b9a7f5" stroke-width="9"/></g>${ball('wS',r,'#f5d98b','#5c3b10',`<path d="M-38-14q38 8 76 0v7q-38 8-76 0zM-38 8q38 8 76 0v8q-38 8-76 0z" fill="#e2b864"/>`)}<g transform="rotate(-16)"><path d="M-70 0A70 19 0 0 0 70 0" fill="none" stroke="#d6caff" stroke-width="9"/></g>`},
 {name:'deep space',r:34,line:'You left the solar system. The dot sends its regards.',art:r=>`<g transform="rotate(-20) scale(1 .62)"><circle r="50" fill="#7c6cf0" opacity=".22"/><g fill="none" stroke-linecap="round"><path d="M4-6c26-8 42 12 26 32S-26 44-44 18" stroke="#b9a7f5" stroke-width="8"/><path d="M-4 6C-30 14-46-6-30-26S26-44 44-18" stroke="#ff9fba" stroke-width="8"/></g><circle r="13" fill="#fff3c4"/></g>`}];
const from={typing:[25,45,70,90],colour:[12,22,32,40],stars:[3,5,8,11],chain:[5,12,25,40],tiles:[4,7,10,13],sums:[8,16,25,32],shade:[8,14,20,26]};
// Where each world sits: wide screens, then phones (left to right along the bottom, then back up).
const wide={w:960,h:290,k:1,at:[[62,206],[196,120],[330,196],[504,142],[694,186],[872,118]]},slim={w:340,h:484,k:.86,at:[[56,418],[170,394],[288,364],[186,206],[72,222],[280,62]]};
const cap=s=>s[0].toUpperCase()+s.slice(1);

window.voyage=(id,n,val)=>{const reach=[1,...from[id]],stop=reach.filter(x=>n>=x).length,there=worlds[stop],next=reach[stop];
  const m=innerWidth>640?wide:slim,top=i=>[m.at[i][0],m.at[i][1]-worlds[i].r*m.k*(i===5?.45:1)-9];
  const hop=i=>{const a=top(i),b=top(i+1),peak=Math.max(14,Math.min(a[1],b[1])-(m===wide?64:46));return[a,[(a[0]+b[0])/2,2*peak-(a[1]+b[1])/2],b]};
  const clear=(x,y)=>m.at.every(([a,b],i)=>Math.hypot(x-a,(y-b-8)*.9)>(i===4?66:worlds[i].r+22)*m.k+8);
  const sky=Array.from({length:150},(_,i)=>[(i*.6180339*m.w+9)%m.w,(i*i*7.3+i*17.7)%m.h,i]).filter(([x,y])=>clear(x,y)).slice(0,m===wide?84:58);
  const stars=sky.map(([x,y,i])=>{const t=`style="animation-delay:-${(i*.73%5).toFixed(2)}s;animation-duration:${(2.2+i*.37%3).toFixed(2)}s"`;
    return i%9===4?`<path class="glint" ${t} transform-origin="${x} ${y}" d="M${x} ${y-7}q.8 6.2 7 7q-6.2.8-7 7q-.8-6.2-7-7q6.2-.8 7-7z"/>`:`<circle class="${i%2?'tw':''}" ${t} cx="${x}" cy="${y}" r="${i%5?.9:1.5}" opacity="${i%3?.5:.9}"/>`}).join('');
  return{title:stop?`You made it to ${there.name}`:'Still on Earth',line:there.line,next:next==null?'There is nowhere further to go. Yet.':`${cap(worlds[stop+1].name)} starts at ${val(next)}.`,
   art:`<div class="voyage" style="aspect-ratio:${m.w}/${m.h}"><svg viewBox="0 0 ${m.w} ${m.h}" fill="#fff9e3" aria-hidden="true">${stars}</svg><canvas aria-hidden="true"></canvas>
    <svg id="voyage" viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="The dot flew from Earth to ${stop?there.name:'nowhere yet'}"><defs><radialGradient id="beam"><stop offset="0" stop-color="#fff6cf"/><stop offset=".25" stop-color="#ffd94d" stop-opacity=".75"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient></defs>
    ${worlds.slice(1).map((_,i)=>{const[a,c,b]=hop(i);return`<path class="hop wide" pathLength="1" d="M${a}Q${c} ${b}"/><path class="hop" pathLength="1" d="M${a}Q${c} ${b}"/>`}).join('')}
    ${worlds.map((w,i)=>`<g class="world" transform="translate(${m.at[i]}) scale(${m.k})"><g class="orb">${w.art(w.r)}</g><text y="${(i===5?34:w.r)+24}" text-anchor="middle">${cap(w.name.replace('the ',''))}</text></g>`).join('')}
    <g class="dot"><g class="beam"><circle r="34" fill="url(#beam)"/><path d="M0-44Q1.6-6 0 0Q-1.6-6 0-44M0 44Q1.6 6 0 0Q-1.6 6 0 44M-44 0Q-6 1.6 0 0Q-6-1.6-44 0M44 0Q6 1.6 0 0Q6-1.6 44 0" fill="#fff3b8"/></g><circle r="9" fill="#e2a52a"/><circle class="lamp" r="9" fill="#ffe680"/><circle cx="-2.4" cy="-2.8" r="3" fill="#fff"/></g></svg></div>`,
   // Runs the flight and returns a function that stops it.
   launch(){const svg=document.getElementById('voyage'),box=svg.parentNode,dot=svg.querySelector('.dot'),paths=[...svg.querySelectorAll('.hop')],groups=[...svg.querySelectorAll('.world')],show=planets(box.querySelector('canvas'));
    box.classList.toggle('flat',!show);let id=0,t0=0,was=0,at=-1;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,WAIT=600,HOP=680;
    const glow=worlds.map((_,i)=>i?0:1),dip=worlds.map(()=>0),speed=[.3,.16,.26,.42,.34,.1]; // how lit each world is, its bounce, and how fast it turns
    const put=(x,y,sx=1,sy=1)=>dot.setAttribute('transform',`translate(${x} ${y}) scale(${sx} ${sy})`);
    const land=i=>{if(i===at)return;at=i;dip[i]=1;groups.forEach((g,k)=>{g.classList.toggle('here',k===i);g.classList.toggle('been',k<=i)})},trail=(i,v)=>{for(const p of[paths[i*2],paths[i*2+1]])if(p){p.style.strokeDashoffset=v;p.style.visibility='visible'}};
    const paint=t=>{if(!show)return;const z=box.clientWidth/m.w;show.draw(worlds.map((w,i)=>({kind:i,x:m.at[i][0]*z,y:(m.at[i][1]+Math.sin(dip[i]*Math.PI)*5)*z,r:w.r*(i===5?1.45:1)*m.k*z,spin:i===0?1.2+t*speed[0]:t*speed[i]*(i===5?-1:1)+[0,2,1,-.5,0,0][i],dim:glow[i]})),t)};
    const tick=t=>{t0||=t;const e=t-t0-WAIT,dt=Math.min(.05,(t-was)/1000||0),i=Math.floor(e/HOP);was=t;
      if(e<0){const q=Math.max(0,1+e/200);land(0);put(...top(0),1+q*.22,1-q*.22)}
      else if(i<stop){const u=(e%HOP)/HOP,[a,c,b]=hop(i),q=k=>(1-u)**2*a[k]+2*u*(1-u)*c[k]+u*u*b[k],s=Math.abs(u-.5)*2,flat=u<.08||u>.92;
        put(q(0),q(1),1-s*.12+(flat?.2:0),1+s*.14-(flat?.34:0));if(i)trail(i-1,0);trail(i,1-u);land(i)}
      else{for(let k=0;k<stop;k++)trail(k,0);land(stop);const d=Math.sin(dip[stop]*Math.PI)*5;put(top(stop)[0],top(stop)[1]+d)}
      glow.forEach((g,k)=>{glow[k]+=((k<=at?1:0)-g)*Math.min(1,dt*7);dip[k]=Math.max(0,dip[k]-dt*3)});paint((t-t0)/1000);id=requestAnimationFrame(tick)};
    if(calm){for(let k=0;k<stop;k++)trail(k,0);land(stop);dip.fill(0);glow.forEach((_,k)=>glow[k]=k<=stop?1:0);put(...top(stop));paint(0);show?.ready.then(()=>paint(0))}
    else id=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(id);show?.free()}}}};
}
