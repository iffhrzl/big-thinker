// Draws the worlds on the result screen as lit, turning spheres. No library: one WebGL shader, run once per world.
{
const vert=`attribute vec2 a;varying vec2 p;uniform float ext;void main(){p=a*ext;gl_Position=vec4(a,0.,1.);}`;
const frag=`precision highp float;varying vec2 p;uniform int kind;uniform float spin,dim,px,time,maps;uniform sampler2D day,clouds;
const vec3 sun=vec3(-.55,.44,.71);
float hash(vec3 q){q=fract(q*.3183099+vec3(.71,.113,.419));q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
float noise(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(q);q=q*2.03+7.1;a*=.5;}return s;}
float craters(vec3 q){vec3 i=floor(q);float s=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 c=i+vec3(x,y,z),o=vec3(hash(c),hash(c+3.7),hash(c+9.2));
  float r=.16+.26*hash(c+5.5),d=length(q-c-o)/r;s+=smoothstep(1.35,1.,d)*smoothstep(.72,1.,d)*.9-smoothstep(.95,.55,d)*.55;}return s;}
vec3 turn(vec3 n,float s,float t){float c=cos(t),k=sin(t);n=vec3(n.x,c*n.y-k*n.z,k*n.y+c*n.z);c=cos(s);k=sin(s);return vec3(c*n.x+k*n.z,n.y,c*n.z-k*n.x);}
void main(){
  vec2 q=p;vec4 back=vec4(0.),front=vec4(0.);
  if(kind==5){ // a spiral galaxy
    float c=cos(.42),k=sin(.42);q=vec2(c*q.x+k*q.y,(c*q.y-k*q.x)/.55);float r=length(q),a=atan(q.y,q.x)+spin;
    float arm=pow(.5+.5*cos(2.*a-7.*log(r+.12)),2.2),dust=fbm(vec3(cos(a)*r*5.,sin(a)*r*5.,1.)),fade=smoothstep(1.5,.15,r);
    vec3 col=mix(vec3(1.,.93,.76),mix(vec3(.62,.55,1.),vec3(1.,.55,.72),smoothstep(.35,.7,dust)),smoothstep(.05,.5,r));
    float glow=exp(-r*r*16.)*1.5+(arm*(.35+dust)+.12)*fade*.95;float spark=step(.985,hash(floor(vec3(cos(a)*r,sin(a)*r,0.)*26.)))*fade*arm;
    glow=clamp(glow+spark,0.,1.);gl_FragColor=vec4(col*glow,glow)*(.38+.62*dim);return;}
  float r=length(q),edge=1.-smoothstep(1.-px,1.+px,r);vec3 col=vec3(0.),air=vec3(.5,.7,1.);float haze=.5,alpha=edge;
  if(kind==4){ // Saturn's rings, split into the half behind and the half in front
    float c=cos(-.28),k=sin(-.28);vec2 v=vec2(c*q.x+k*q.y,(c*q.y-k*q.x)/.3);float d=length(v);
    float band=.55+.45*noise(vec3(d*22.,2.,3.)),in_=smoothstep(1.24,1.3,d)*smoothstep(2.08,2.02,d);band*=1.-.85*smoothstep(.035,.0,abs(d-1.76));band*=mix(.55,1.,smoothstep(1.28,1.5,d));
    vec4 ring=vec4(mix(vec3(.93,.83,.66),vec3(.8,.76,.92),smoothstep(1.4,2.,d))*(.65+.45*band),1.)*in_*band;
    if(v.y>0.){ring.rgb*=mix(.25,1.,smoothstep(.75,1.15,length(vec2(v.x*.9-v.y*.28,v.y*.3-.1))));back=ring;}else front=ring;}
  if(edge>0.){
    vec3 n=vec3(q,sqrt(max(0.,1.-r*r)));float lit=smoothstep(-.12,.95,dot(n,sun)),gloss=0.;vec3 m;
    if(kind==0){m=turn(n,spin,.35);vec2 uv=vec2(atan(m.x,m.z)/6.2831853+.5,.5-asin(clamp(m.y,-1.,1.))/3.1415927);
      vec3 land=mix(vec3(.05,.2,.55),vec3(.24,.5,.24),smoothstep(.5,.55,fbm(m*2.2)));if(maps>.5)land=pow(texture2D(day,uv).rgb,vec3(.8))*1.35;
      float cl=maps>.5?texture2D(clouds,uv+vec2(time*.004,0.)).r:smoothstep(.55,.75,fbm(m*3.+9.));col=mix(land,vec3(1.),cl*.85);gloss=.35;haze=1.1;}
    else if(kind==1){m=turn(n,spin,.1);float sea=smoothstep(.42,.6,fbm(m*1.7+2.));col=mix(vec3(.86,.86,.9),vec3(.56,.57,.65),sea)*(.86+.28*fbm(m*9.));col+=craters(m*2.6)*.13+craters(m*5.5)*.08;air=vec3(.8,.85,1.);haze=.12;}
    else if(kind==2){m=turn(n,spin,.4);float f=fbm(m*2.1+vec3(4.)),g=fbm(m*6.);col=mix(vec3(.93,.5,.28),vec3(.52,.2,.12),smoothstep(.42,.64,f));col=mix(col,vec3(1.,.7,.45),smoothstep(.55,.75,g)*.45);col+=craters(m*4.)*.04;
      col=mix(col,vec3(1.,.97,.94),smoothstep(.87,.92,abs(m.y)+g*.09-.03));air=vec3(1.,.62,.42);haze=.45;}
    else if(kind==3){m=turn(n,spin,.12);float w=fbm(vec3(m.x*3.,m.y*9.,m.z*3.))-.5,y=m.y+w*.09,b=sin(y*19.)*.5+.5,t=sin(y*43.+w*6.)*.5+.5;
      col=mix(vec3(.97,.87,.7),vec3(.74,.45,.27),smoothstep(.45,.8,b)*smoothstep(1.,.6,abs(m.y)));col=mix(col,vec3(1.,.95,.86),t*.22);col*=.9+.25*fbm(vec3(m.x*7.,m.y*30.,m.z*7.));
      vec2 s=vec2(atan(m.x,m.z),m.y+.33)/vec2(.36,.135);float o=length(s+w*.35);col=mix(col,vec3(.98,.9,.78),smoothstep(1.35,1.,o)*.7);col=mix(col,vec3(.83,.3,.17)*(.85+.3*sin(o*9.)*.5),smoothstep(1.,.75,o));
      col=mix(col,vec3(.6,.48,.42),smoothstep(.72,1.,abs(m.y))*.6);air=vec3(1.,.82,.6);haze=.4;}
    else{float c=cos(-.28),k=sin(-.28);vec3 v=vec3(c*n.x+k*n.y,c*n.y-k*n.x,n.z);m=turn(v,spin,.3);float w=fbm(vec3(m.x*2.,m.y*8.,m.z*2.))-.5;
      col=mix(vec3(.98,.87,.62),vec3(.83,.65,.4),smoothstep(.35,.8,sin((m.y+w*.04)*16.)*.5+.5));col=mix(col,vec3(1.,.96,.82),.25*(sin(m.y*41.)*.5+.5));
      float sh=length(vec2(v.x-.12,(v.y-.2)/.3));col*=1.-.45*smoothstep(1.2,1.3,sh)*smoothstep(1.95,1.75,sh)*step(v.y,.2);air=vec3(1.,.88,.62);haze=.35;}
    float rim=pow(1.-n.z,2.6);col=col*(.045+lit*1.12)+air*rim*lit*haze+vec3(1.,.97,.9)*pow(max(dot(n,normalize(sun+vec3(0.,0.,1.))),0.),42.)*gloss+air*rim*.05;}
  float glow=exp(-max(r-1.,0.)*17.)*smoothstep(-.5,.9,dot(q/max(r,.001),sun.xy))*haze*.5*(1.-edge)*smoothstep(1.3,1.1,r);
  vec4 o=vec4(col*edge+air*glow,max(alpha,glow));o=o+back*(1.-o.a);o=front+o*(1.-front.a);
  float g=dot(o.rgb,vec3(.3,.5,.2));o.rgb=mix(vec3(g)*vec3(.55,.6,.85),o.rgb,.35+.65*dim)*(.52+.48*dim);gl_FragColor=o;
}`;
let shots; // the Earth maps, fetched once
const load=()=>shots||(shots=Promise.all(['day-small','clouds'].map(f=>fetch('earth/'+f+'.webp').then(r=>{if(!r.ok)throw Error(f);return r.blob()}).then(createImageBitmap))));

// Returns null if the device can't draw it. draw(list,time): each item is {x,y,r,kind,spin,dim} in CSS pixels.
window.planets=canvas=>{const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!gl)return null;
  const prog=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(h));return null}gl.attachShader(prog,h)}
  gl.linkProgram(prog);gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const at=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const u=Object.fromEntries(['kind','spin','dim','px','time','maps','ext','day','clouds'].map(n=>[n,gl.getUniformLocation(prog,n)]));let maps=0,gone=false;gl.uniform1i(u.day,0);gl.uniform1i(u.clouds,1);
  const ready=load().then(b=>{if(gone)return;b.forEach((img,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)});maps=1}).catch(()=>{});
  return{ready,free(){gone=true;gl.getExtension('WEBGL_lose_context')?.loseContext()},
    draw(list,time){const D=Math.min(devicePixelRatio||1,2),W=Math.round(canvas.clientWidth*D),H=Math.round(canvas.clientHeight*D);if(!W)return;if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
      gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(u.time,time);gl.uniform1f(u.maps,maps);
      for(const o of list){const ext=o.kind===4?2.15:o.kind===5?1.5:1.3,s=o.r*ext*D;gl.viewport(Math.round(o.x*D-s),Math.round(H-o.y*D-s),Math.round(s*2),Math.round(s*2));
        gl.uniform1i(u.kind,o.kind);gl.uniform1f(u.ext,ext);gl.uniform1f(u.spin,o.spin);gl.uniform1f(u.dim,o.dim);gl.uniform1f(u.px,1/(o.r*D));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}}};
}
