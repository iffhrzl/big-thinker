// The result screen: the glowing dot launches from Earth and hops from planet to planet. The score decides where it lands.
{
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
  const dust=Array.from({length:46},(_,i)=>`<circle cx="${(i*61.8+9)%100}%" cy="${(i*i*7.3+i*17)%100}%" r="${i%7?1:1.9}" opacity="${i%3?.4:.85}"/>`).join('');
  return{title:stop?`You made it to ${there.name}`:'Still on Earth',line:there.line,next:next==null?'There is nowhere further to go. Yet.':`${cap(worlds[stop+1].name)} starts at ${val(next)}.`,
   art:`<svg class="voyage" id="voyage" viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="The dot flew from Earth to ${stop?there.name:'nowhere yet'}"><g fill="#fff9e3">${dust}</g>
    ${worlds.slice(1).map((_,i)=>{const[a,c,b]=hop(i);return`<path class="hop" pathLength="1" d="M${a}Q${c} ${b}"/>`}).join('')}
    ${worlds.map((w,i)=>`<g class="world" transform="translate(${m.at[i]}) scale(${m.k})"><g class="orb ${i>stop?'far':''}">${w.art(w.r)}</g><text y="${(i===5?34:w.r)+24}" text-anchor="middle">${cap(w.name.replace('the ',''))}</text></g>`).join('')}
    <g class="dot"><circle r="19" fill="#ffd94d" opacity=".25"/><circle r="9.5" fill="#ffd94d"/><circle cx="-2.5" cy="-3" r="3.4" fill="#fff"/></g></svg>`,
   // Runs the flight and returns a function that stops it.
   launch(){const svg=document.getElementById('voyage'),dot=svg.querySelector('.dot'),paths=svg.querySelectorAll('.hop'),groups=svg.querySelectorAll('.world');let id=0,t0=0;
    const put=(x,y,sx=1,sy=1)=>dot.setAttribute('transform',`translate(${x} ${y}) scale(${sx} ${sy})`),land=i=>{groups.forEach((g,k)=>g.classList.toggle('here',k===i))};
    const finish=()=>{for(let i=0;i<stop;i++)paths[i].style.strokeDashoffset=0;put(...top(stop));land(stop);svg.classList.add('done')};
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){finish();return()=>{}}
    put(...top(0));const WAIT=500,HOP=620;
    const tick=t=>{t0||=t;const e=t-t0-WAIT,i=Math.floor(e/HOP);if(i>=stop){finish();return}
      if(e<0){const q=Math.max(0,1+e/200);put(...top(0),1+q*.22,1-q*.22)}
      else{const u=(e%HOP)/HOP,[a,c,b]=hop(i),q=k=>(1-u)**2*a[k]+2*u*(1-u)*c[k]+u*u*b[k],s=Math.abs(u-.5)*2;put(q(0),q(1),1-s*.12+(u<.08||u>.92?.2:0),1+s*.14-(u<.08||u>.92?.34:0));
        paths[i].style.strokeDashoffset=1-u;if(i)paths[i-1].style.strokeDashoffset=0;land(u>.9?i+1:u<.15?i:-1)}
      id=requestAnimationFrame(tick)};
    id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id)}}};
}
