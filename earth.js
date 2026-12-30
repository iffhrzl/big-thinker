// The spinning Earth on the menu. No library: one WebGL shader works out the sphere for each pixel.
{
const home=document.getElementById('home'),orbit=document.getElementById('orbit'),canvas=document.getElementById('earth');
const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
const calm=matchMedia('(prefers-reduced-motion:reduce)');

const vert=`attribute vec2 a;varying vec2 p;void main(){p=a*1.16;gl_Position=vec4(a,0.,1.);}`;
const frag=`precision highp float;
varying vec2 p;uniform sampler2D day,lights,clouds;uniform vec2 turn;uniform float drift,px;uniform vec3 sun;
const vec3 air=vec3(.36,.62,1.);
vec2 map(vec3 n,float spin){                  // point on the sphere to a place on the map
  float c=cos(turn.y),s=sin(turn.y);n=vec3(n.x,c*n.y+s*n.z,c*n.z-s*n.y);
  return vec2((atan(n.x,n.z)+spin)/6.2831853+.5,.5-asin(clamp(n.y,-1.,1.))/3.1415927);}
void main(){
  float r=length(p);
  vec3 rim=vec3(p/max(r,.001),0.);
  float glow=smoothstep(-.1,.9,dot(rim,sun))*exp(-max(r-1.,0.)*38.)*.75*smoothstep(1.09,1.03,r);
  vec3 halo=air*glow;
  float edge=1.-smoothstep(1.-px,1.+px,r);
  vec3 col=vec3(0.);
  if(edge>0.){
    vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
    float l=dot(n,sun),lit=smoothstep(-.04,.55,l),dark=smoothstep(.06,-.12,l);
    vec2 uv=map(n,turn.x);
    vec3 land=texture2D(day,uv).rgb;land=pow(land,vec3(.86))*1.25;
    float cl=texture2D(clouds,map(n,turn.x+drift)).r;
    float sea=smoothstep(.0,.16,land.b-land.r);
    vec3 h=normalize(sun+vec3(0.,0.,1.));
    float shine=pow(max(dot(n,h),0.),40.)*sea*.5;
    vec3 surface=mix(land+shine,vec3(.96,.97,1.),cl*.85);
    float fres=pow(1.-n.z,2.6);
    col=surface*lit*1.15+air*fres*lit*.7;
    col+=vec3(1.,.72,.38)*texture2D(lights,uv).r*dark*(1.-cl*.6)*.62;
    col+=air*fres*fres*.05+vec3(.008,.012,.027);
  }
  gl_FragColor=vec4(mix(halo,col,edge),max(edge,glow));
}`;

const make=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
const map=async(unit,file)=>{const r=await fetch('earth/'+file+'.webp');if(!r.ok)throw Error(file);
  const img=await createImageBitmap(await r.blob());gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);img.close()};

const start=async()=>{
  const prog=gl.createProgram();gl.attachShader(prog,make(gl.VERTEX_SHADER,vert));gl.attachShader(prog,make(gl.FRAGMENT_SHADER,frag));gl.linkProgram(prog);gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(prog,0,'a');gl.linkProgram(prog);gl.useProgram(prog);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const u=n=>gl.getUniformLocation(prog,n);
  ['day','lights','clouds'].forEach((n,i)=>gl.uniform1i(u(n),i));
  const big=innerWidth>640&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096;
  await Promise.all([map(0,big?'day':'day-small'),map(1,'lights'),map(2,'clouds')]);

  let spin=.35,tilt=.92,drift=0,vx=0,grab=null,last=0,seen=true,frame=0;
  const uTurn=u('turn'),uDrift=u('drift'),uPx=u('px'),uSun=u('sun');
  // The sun starts in front (a full Earth) and ends below and behind it (the crescent).
  const front=[-.36,.32,.876],below=[.09,-.59,-.80],gap=Math.acos(front.reduce((s,v,i)=>s+v*below[i],0));
  const part=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  const size=()=>{const s=Math.min(2200,Math.round(canvas.clientWidth*Math.min(devicePixelRatio||1,2)));if(s&&canvas.width!==s){canvas.width=canvas.height=s;gl.viewport(0,0,s,s)}};
  const draw=now=>{frame=0;const dt=Math.min(.05,(now-last)/1000);last=now;size();
    if(!grab){if(!calm.matches){spin-=dt*.035;drift-=dt*.006}spin+=vx*dt;vx*=Math.exp(-dt*2.2)}
    // Peek in from the left beside the last game, roll to the middle, turn into a crescent, then settle under the stars.
    const L=window.flight?flight.land:1,peek=part(window.flight?flight.peek:1,0,1),roll=part(L,.04,.6),dusk=part(L,.22,.74),rest=part(L,.4,1),wide=canvas.offsetWidth,ball=wide/1.16;
    const small=Math.min(1,.7*Math.min(innerWidth,innerHeight)/ball),scale=small+(1-small)*rest,x=-(1-roll)*(innerWidth/2+ball*small*(.56-.34*peek)),y=(1-rest)*(innerHeight*.5-canvas.offsetTop-wide/2);
    canvas.style.transform=`translate(-50%,0) translate(${x}px,${y}px) scale(${scale})`;
    const s0=Math.sin((1-dusk)*gap),s1=Math.sin(dusk*gap),k=Math.sin(gap);gl.uniform3f(uSun,...front.map((v,i)=>(v*s0+below[i]*s1)/k));
    gl.uniform2f(uTurn,spin-x/(ball*small/2),tilt-(1-dusk)*.6);gl.uniform1f(uDrift,drift);gl.uniform1f(uPx,2.32/canvas.width);if(peek)gl.drawArrays(gl.TRIANGLES,0,3);
    if(!calm.matches||grab||Math.abs(vx)>.01)wake()};
  const wake=()=>{if(!frame&&seen&&!home.hidden&&!document.hidden)frame=requestAnimationFrame(draw)};
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()}).observe(orbit);
  document.addEventListener('visibilitychange',wake);addEventListener('resize',wake);

  // Drag anywhere in this section except a star. Sideways spins it, and a mouse can tilt it too.
  orbit.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,a'))return;grab={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};vx=0;orbit.setPointerCapture(e.pointerId);orbit.classList.add('held');wake()});
  orbit.addEventListener('pointermove',e=>{if(!grab||e.pointerId!==grab.id)return;const k=2.32/canvas.clientWidth,dx=(e.clientX-grab.x)*k,dt=Math.max(8,e.timeStamp-grab.t)/1000;
    spin-=dx;vx=vx*.6-dx/dt*.4;if(e.pointerType==='mouse')tilt=Math.max(-.4,Math.min(1.35,tilt+(e.clientY-grab.y)*k));
    grab.x=e.clientX;grab.y=e.clientY;grab.t=e.timeStamp;wake()});
  const drop=e=>{if(!grab||e.pointerId!==grab.id)return;if(e.timeStamp-grab.t>90)vx=0;vx=Math.max(-3,Math.min(3,vx));grab=null;orbit.classList.remove('held');wake()};
  orbit.addEventListener('pointerup',drop);orbit.addEventListener('pointercancel',drop);
  wake();canvas.classList.add('on');
};
// If the device can't draw it, the menu shows the NASA photo instead.
const photo=()=>orbit.classList.add('photo');
// The maps only load once you are close.
if(gl)new IntersectionObserver((s,io)=>{if(!s[0].isIntersecting)return;io.disconnect();start().catch(e=>{console.warn('Earth:',e);photo()})},{rootMargin:'250% 0px'}).observe(orbit);else photo();
canvas.addEventListener('webglcontextlost',()=>{canvas.classList.remove('on');photo()});
}
