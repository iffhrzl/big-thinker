// The space crew. Every result earns one, from the turtle (just warming up) to the octopus (the best).
{
const N='#10174d',eye=(x,y,r=4.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${N}"/><circle cx="${x+r*.35}" cy="${y-r*.4}" r="${r*.36}" fill="#fff"/>`;
const smile=(x,y,w=7)=>`<path d="M${x-w} ${y}q${w} ${w*1.1} ${w*2} 0" fill="none" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`;
const blush=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#ff6b47" opacity=".45"/>`;
const helmet=(x,y,rx,ry=rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#9db8ff" fill-opacity=".2" stroke="#6f86ea" stroke-width="3.5"/><path d="M${x-rx*.68} ${y-ry*.2}q${rx*.08} ${-ry*.42} ${rx*.44} ${-ry*.52}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
const svg=b=>`<svg viewBox="0 0 160 160" aria-hidden="true">${b}</svg>`;
const crew=[
 {name:'Turtle',art:svg(`<path d="M22 112q-14 2-16-8q10-2 18 0z" fill="#8fd17a"/><rect x="34" y="106" width="20" height="26" rx="10" fill="#77bf63"/><rect x="82" y="106" width="20" height="26" rx="10" fill="#77bf63"/>
  <path d="M96 108q18 2 22-18l14 6q-2 26-30 26z" fill="#8fd17a"/><path d="M18 108a49 50 0 0 1 98 0z" fill="#2f9e63"/><path d="M52 108l-9-22 14-19h20l14 19-9 22zM57 67l-7-7M77 67l8-7M43 86l-20 2M91 86l20 2" fill="#48b97c" stroke="#207a4a" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="102" width="110" height="13" rx="6.5" fill="#ffd94d"/>
  <circle cx="128" cy="78" r="20" fill="#8fd17a"/>${eye(134,74)}${smile(134,85,5)}${blush(121,85)}${helmet(128,77,29)}`)},
 {name:'Dino',art:svg(`<path d="M50 100q-26 18-46 4q22 34 60 26z" fill="#7c6cf0"/><path d="M58 60l-12 5 9 8-13 7 11 8-11 9 14 6z" fill="#ffd94d"/><rect x="58" y="118" width="21" height="28" rx="9" fill="#6455d6"/><rect x="84" y="118" width="21" height="28" rx="9" fill="#6455d6"/>
  <path d="M54 62q0-36 40-36q38 0 38 24q0 18-30 19q10 20 8 38q-2 26-30 26q-28 0-28-34z" fill="#7c6cf0"/><path d="M76 86q-4 40 8 45q22 0 24-24q1-12-5-25z" fill="#cfc8ff"/><path d="M98 84q12-1 14 8M96 95q11 0 12 8" fill="none" stroke="#6455d6" stroke-width="7" stroke-linecap="round"/>
  <path d="M98 58q18 2 31-5" fill="none" stroke="${N}" stroke-width="3" stroke-linecap="round"/><path d="M106 58l3 6 4-6zM117 57l3 5 4-7z" fill="#fff"/>${eye(94,42,5)}<circle cx="125" cy="41" r="2" fill="${N}"/>${blush(86,54)}${helmet(93,47,49,41)}`)},
 {name:'Rabbit',art:svg(`<path d="M62 58q-18-46-4-50q14-2 18 46zM98 58q18-46 4-50q-14-2-18 46z" fill="#ff9fba"/><path d="M65 50q-9-32-4-34q6 0 9 32zM95 50q9-32 4-34q-6 0-9 32z" fill="#ffd3de"/>
  <circle cx="48" cy="124" r="10" fill="#ffd3de"/><path d="M50 118q0-28 30-28t30 28q0 30-30 30t-30-30z" fill="#ff9fba"/><ellipse cx="80" cy="124" rx="17" ry="19" fill="#ffe6ec"/><ellipse cx="62" cy="146" rx="15" ry="8" fill="#f583a3"/><ellipse cx="98" cy="146" rx="15" ry="8" fill="#f583a3"/>
  <circle cx="80" cy="72" r="28" fill="#ff9fba"/>${eye(69,69)}${eye(91,69)}<path d="M76 77h8l-4 5z" fill="${N}"/>${smile(80,83,5)}${blush(61,79)}${blush(99,79)}${helmet(80,72,37,35)}`)},
 {name:'Octopus',art:svg(`<g fill="none" stroke="#e8522d" stroke-width="13" stroke-linecap="round"><path d="M54 96q-14 26-36 14q-12-8-4-18"/><path d="M106 96q14 26 36 14q12-8 4-18"/><path d="M62 104q-4 32-28 34q-10 0-12-8"/><path d="M98 104q4 32 28 34q10 0 12-8"/></g>
  <g fill="none" stroke="#ff6b47" stroke-width="13" stroke-linecap="round"><path d="M50 86q-20 8-32-8q-6-10 2-16"/><path d="M110 86q20 8 32-8q6-10-2-16"/><path d="M72 106q0 26-10 38"/><path d="M88 106q0 26 10 38"/></g>
  <path d="M44 66q0-42 36-42t36 42q0 22-12 40H56q-12-18-12-40z" fill="#ff6b47"/><circle cx="62" cy="40" r="5" fill="#ff9478"/><circle cx="74" cy="33" r="3.5" fill="#ff9478"/><circle cx="101" cy="42" r="4.5" fill="#ff9478"/>
  ${eye(68,68,6)}${eye(92,68,6)}${smile(80,80,7)}<ellipse cx="58" cy="80" rx="5" ry="3" fill="#ffd94d"/><ellipse cx="102" cy="80" rx="5" ry="3" fill="#ffd94d"/>${helmet(80,62,46,44)}`)}];

// from: the scores where the dino, rabbit and octopus begin. says: one line per animal.
const says=['Slow and steady. You are warming up nicely.','Stomping along. That is a solid score.','Quick on your feet. Not many get this far.','Eight arms, one brilliant brain. Top of the crew.'];
const ranks={
 typing:{from:[25,45,70],says:['Slow and steady. Every letter got your full attention.','Impressive, considering those tiny arms.','Hopping across the keyboard. That is fast.','Are you typing with all eight arms?']},
 colour:{from:[12,22,32]},stars:{from:[3,5,8]},chain:{from:[5,12,25]},tiles:{from:[4,7,10]},sums:{from:[8,16,25]},shade:{from:[8,14,20]}};
window.earned=(id,n,val)=>{const r=ranks[id],k=r.from.filter(x=>n>=x).length,up=r.from[k];
  return{name:crew[k].name,art:crew[k].art,line:(r.says||says)[k],
    row:`<div class="crew">${crew.map((c,i)=>`<div class="${i===k?'me':i>k?'locked':''}">${c.art}<span>${c.name}</span></div>`).join('')}</div>`,
    next:up==null?'You have met the whole crew.':`${crew[k+1].name} starts at ${val(up)}`}};
}
