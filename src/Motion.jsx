import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import * as T from 'three';
const art=window.GRAND,clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>n*n*(3-2*n);
export const quiet=matchMedia('(prefers-reduced-motion:reduce)');
// One damped copy of the scroll position drives every scroll-linked effect.
// The page itself scrolls natively; only the effects ease toward it, so they
// glide instead of stepping with each wheel notch.
let smooth=typeof scrollY==='number'?scrollY:0,tickId=0,last=0;
const tracks=new Set();
function tick(t){
 tickId=0;
 const y=scrollY,gap=y-smooth,dt=last?Math.min(64,t-last):16.7;last=t;
 smooth=quiet.matches||Math.abs(gap)<.4?y:smooth+gap*(1-Math.pow(1-.15,dt/16.7));
 tracks.forEach(f=>f(y-smooth));
 if(smooth!==y)tickId=requestAnimationFrame(tick);else last=0;
}
const wake=()=>{if(!tickId)tickId=requestAnimationFrame(tick)};
if(typeof window!=='undefined'){addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake)}
export function useTrack(ref,update){
 useLayoutEffect(()=>{
  const el=ref.current;
  const draw=lag=>{
   const r=el.getBoundingClientRect(),top=r.top+lag;
   update(el,{top,height:r.height,bottom:top+r.height},innerHeight,quiet.matches);
  };
  tracks.add(draw);
  const changes=new ResizeObserver(wake);
  changes.observe(el);changes.observe(document.body);
  document.fonts.ready.then(wake);
  quiet.addEventListener('change',wake);
  draw(scrollY-smooth);
  return ()=>{tracks.delete(draw);changes.disconnect();quiet.removeEventListener('change',wake)}
 },[]);
}

// A shallow surface below the terrace catches the evening light. Its projected
// tangent planes respond to the local wave height and to a passing pointer.
export function Pool(){
 const ref=useRef(null);
 useEffect(()=>{
  const host=ref.current,canvas=host.querySelector('canvas'),img=host.querySelector('img');
  if(quiet.matches||!canvas.getContext('webgl2',{alpha:true}))return;
  const renderer=new T.WebGLRenderer({canvas,alpha:true,powerPreference:'low-power'});
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,10);camera.position.z=2;
  const env=new T.Texture(img);env.colorSpace=T.SRGBColorSpace;
  const uniforms={pool:{value:env},clock:{value:0},touch:{value:new T.Vector3(-1,-1,-100)},crop:{value:new T.Vector2(1,1)}};
  const water=new T.Mesh(new T.PlaneGeometry(2,2,138,52),new T.ShaderMaterial({
    transparent:true,uniforms,
    vertexShader:`varying vec2 coord;
    uniform float clock;
    void main(){
      coord=uv;
      float wave=sin(18.*uv.x+clock)*cos(51.*uv.y+clock*.6);
      vec3 p=position;p.z+=.003*wave;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader:`varying vec2 coord;
    uniform sampler2D pool;
    uniform vec2 crop;
    uniform float clock;
    uniform vec3 touch;
    float surface(vec2 p,float t){
     float r=distance(p,touch.xy);
     float age=max(0.,t-touch.z);
     float echo=sin(r*130.-age*11.)*exp(-age*1.8-abs(r-age*.14)*29.);
     return .36*sin(94.*p.y+11.*p.x+t*1.25)+.21*cos(183.*p.y+sin(15.*p.x+t))
       +.13*cos(336.*p.y-9.*p.x+1.7*t)+.19*sin(p.y*63.-p.x*19.+t*.71)+echo;
    }
    void main(){
     vec2 p=(coord-.5)*crop+.5;
     float depth=.356-p.y;
     if(depth<0.)discard;
     float h=surface(p,clock);
     vec2 slope=vec2(surface(p+vec2(.003,0.),clock)-h,surface(p+vec2(0.,.001),clock)-h);
     vec3 N=normalize(vec3(-slope.x,.49,-slope.y));
     vec3 R=reflect(normalize(vec3(0.,-.37,-1.)),N);
     vec2 reflected=vec2(p.x,.357+depth*.83)+vec2(R.x*.09,R.z*.034+h*.032);
     vec3 dusk=texture2D(pool,reflected).rgb;
     vec3 glint=vec3(1.,.74,.32)*pow(max(0.,dot(N,normalize(vec3(.03,.96,-.31)))),78.)*.12;
     gl_FragColor=vec4(dusk*.67+glint,smoothstep(0.,.045,depth)*.43);
     #include <colorspace_fragment>
    }`
  }));
  scene.add(water);
  function measure(){
   const {clientWidth:w,clientHeight:h}=host,ar=w/h,ia=img.naturalWidth/img.naturalHeight;
   if(!ia)return;
   renderer.setSize(Math.min(w,1700),Math.min(h,960),false);
   uniforms.crop.value.set(Math.min(ar/ia,1),Math.min(ia/ar,1));env.needsUpdate=true
  }
  const ro=new ResizeObserver(measure);ro.observe(host);
  const pointer=e=>{const box=host.getBoundingClientRect(),c=uniforms.crop.value;
   uniforms.touch.value.set(((e.clientX-box.left)/box.width-.5)*c.x+.5,(.5-(e.clientY-box.top)/box.height)*c.y+.5,uniforms.clock.value)};
  host.parentElement.addEventListener('pointermove',pointer,{passive:true});
  let frame,last=0,visible=false;
  function render(t){
   if(!visible||document.hidden)return;
   if(t-last>=40&&!quiet.matches&&img.complete&&img.naturalWidth){
    last=t;uniforms.clock.value=t*.001;renderer.render(scene,camera)
   }
   frame=requestAnimationFrame(render);
  }
  const kick=()=>{cancelAnimationFrame(frame);if(visible&&!document.hidden)frame=requestAnimationFrame(render)};
  const io=new IntersectionObserver(([record])=>{visible=record.isIntersecting;kick()});
  io.observe(host);document.addEventListener('visibilitychange',kick);
  img.addEventListener('load',measure);measure();
  return ()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();renderer.dispose();water.geometry.dispose();water.material.dispose();env.dispose();img.removeEventListener('load',measure);document.removeEventListener('visibilitychange',kick);host.parentElement?.removeEventListener('pointermove',pointer)};
 },[]);
 return <div ref={ref} className="coverPhoto"><img src={art.house} alt="Architectural illustration of a sandstone and timber residence at dusk" fetchPriority="high"/><canvas aria-hidden="true"/></div>
}

export function Sound(){
 const [on,setOn]=useState(false),audio=useRef();
 function toggle(){
  if(!audio.current){
   const ctx=new AudioContext(),volume=ctx.createGain();volume.gain.value=0;volume.connect(ctx.destination);
   const noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate),channel=noise.getChannelData(0);
   for(let i=0;i<channel.length;i++)channel[i]=Math.random()*2-1;
   const water=ctx.createBufferSource();water.buffer=noise;water.loop=true;
   const low=ctx.createBiquadFilter();low.type='lowpass';low.frequency.value=720;
   water.connect(low).connect(volume);water.start();
   const lfo=ctx.createOscillator(),swell=ctx.createGain();lfo.frequency.value=.114;swell.gain.value=325;
   lfo.connect(swell).connect(low.frequency);lfo.start();
   [110,164.81,220.16,277.18,329.63].forEach((f,i)=>{
    const tone=ctx.createOscillator(),gain=ctx.createGain(),osc=ctx.createOscillator(),a=ctx.createGain();
    tone.frequency.value=f;gain.gain.value=.032/(1+i*.47);osc.frequency.value=.061+.031*i;a.gain.value=.024/(1+i*.47);
    osc.connect(a).connect(gain.gain);tone.connect(gain).connect(volume);osc.start();tone.start();
   });
   audio.current={ctx,volume};
  }
  const {ctx,volume}=audio.current;
  ctx.resume();volume.gain.cancelScheduledValues(ctx.currentTime);
  volume.gain.setTargetAtTime(on?0:.37,ctx.currentTime,.18);setOn(!on);
 }
 useEffect(()=>()=>audio.current?.ctx.close(),[]);
 return <button className="audio micro" aria-pressed={on} onClick={toggle}><span aria-hidden="true">{[1,2,3,4,5].map(i=><i key={i}/>)}</span>Sound {on?'on':'off'}</button>
}

export function OpeningStatement({stamp}){
 const ref=useRef(null);
 useTrack(ref,(el,r,h,reduce)=>{
  const stage=el.firstElementChild, anchor=el.querySelector('.anchor'),portal=el.querySelector('.portal');
  const bounds=stage.getBoundingClientRect(),box=anchor.getBoundingClientRect();
  const index=reduce?0:clamp(-r.top/Math.max(1,r.height-bounds.height))*200;
  const f=ease(clamp((index-13)/139)),u=ease(clamp((index-117)/47));
  const mix=(x,y)=>x+(y-x)*f;
  const x=mix(box.left-bounds.left,0),y=mix(box.top-bounds.top,0);
  portal.style.width=mix(box.width,bounds.width)+'px';portal.style.height=mix(box.height,bounds.height)+'px';
  portal.style.transform='translate3d('+x+'px,'+y+'px,0)';
  portal.style.borderRadius=(box.height*.5*(1-f))+'px';
  stage.style.setProperty('--zoom',f);stage.style.setProperty('--caption',u);
  stage.style.setProperty('--read',reduce?1:clamp(1-r.top/(h*.76))*.8+.2);
 });
 return <section ref={ref} className="intro paper" aria-label="Our work">
  <div className="introPin">
   <div className="stationary">{stamp}
    <h2 className="sentence">We build <span className="capsule anchor" aria-hidden="true"/> homes and workplaces.<br className="wide"/> We restore <span className="capsule"><img src={art.interior} alt=""/></span> and repair <span className="capsule"><img src={art.materials} alt=""/></span> them too.</h2>
    <div className="ruleRow"><p className="micro">Residential &amp; commercial<br/><span>Across Greater Sydney</span></p><p>From a leaking bathroom to a new townhouse development, we plan the work around your brief, your budget and the day you need it finished.</p></div>
   </div>
   <div className="portal" aria-hidden="true"><img src={art.courtyard} alt=""/></div>
   <div className="portalText"><div className="micro">Design &amp; build <span>Greater Sydney</span></div><h2>A home begins<br/>with a conversation.</h2><div className="micro">Planning &nbsp; · &nbsp; Materials &nbsp; · &nbsp; Construction<span>Design study</span></div></div>
  </div>
 </section>
}

// Five stages of a build. The section pins while each new photograph rises
// over the last, so scrolling reads like the house going up.
const stages=[
 ['p1','Site preparation','We clear and set out the site, plan access for machinery and deliveries, and excavate for the footings.'],
 ['p2','Groundworks','Drainage, reinforcement and the slab pour give the building a level, lasting base.'],
 ['p6','Structure','Floors, frames and steel go up in sequence, checked against the plans at every stage.'],
 ['p3','Lock-up','Brickwork, roofing, windows and doors close the building in against the weather.'],
 ['p8','Handover','Finishes, final inspections and a walkthrough together before you get the keys.']
];
export function Process({stamp,start}){
 const ref=useRef(null),current=useRef(-1);
 useTrack(ref,(el,r,h,reduce)=>{
  const pin=el.firstElementChild,t=reduce?1:clamp(-r.top/Math.max(1,r.height-pin.offsetHeight)),n=stages.length-1,pos=t*n;
  el.querySelectorAll('.layer').forEach((layer,i)=>{
   const p=i?ease(clamp((pos-(i-1)-.15)/.85)):1;
   layer.style.setProperty('--p',p);
  });
  const active=Math.min(n,Math.max(0,Math.floor(pos+.35)));
  if(active!==current.current){
   current.current=active;
   el.querySelectorAll('[data-stage]').forEach(node=>node.classList.toggle('on',+node.dataset.stage===active));
   el.querySelector('.stageNow').textContent=stages[active][1];
  }
  pin.style.setProperty('--t',t);
 });
 return <section id="process" className="process night" ref={ref} aria-label="How a build comes together">
  <div className="processPin">
   <div className="processText">
    {stamp}
    <h2>From the ground up.</h2>
    <ol className="stageList">{stages.map(([,name],i)=><li key={name} data-stage={i}><span className="micro">Stage {i+1}</span>{name}</li>)}</ol>
    <div className="stageCopy">{stages.map(([,name,text],i)=><p key={name} data-stage={i}>{text}</p>)}</div>
    <button className="micro line" onClick={()=>start('New build')}>Plan your build</button>
   </div>
   <div className="processImage" aria-hidden="true">
    {stages.map(([key,name],i)=><div className="layer" key={key} style={{'--p':i?0:1}}><img src={art[key]} alt="" decoding="async"/></div>)}
    <span className="stageNow micro">{stages[0][1]}</span>
    <i className="processBar"/>
   </div>
  </div>
 </section>
}
