import React,{useEffect,useLayoutEffect,useRef} from 'react';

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
 return <section ref={ref} className="intro paper" id="work" aria-label="Our work">
  <div className="introPin">
   <div className="stationary">{stamp}
    <h2 className="sentence">We build <span className="capsule anchor" aria-hidden="true"/> homes and workplaces.<br className="wide"/> We restore <span className="capsule"><img src={art.kitchen} alt=""/></span> and repair <span className="capsule"><img src={art.brick} alt=""/></span> them too.</h2>
    <div className="ruleRow"><p className="micro">Residential &amp; commercial<br/><span>Across Greater Sydney</span></p><p>From a leaking bathroom to a new townhouse development, we plan the work around your brief, your budget and the day you need it finished.</p></div>
   </div>
   <div className="portal" aria-hidden="true"><img src={art.banquette} alt=""/></div>
   <div className="portalText"><div className="micro">Design &amp; build <span>Greater Sydney</span></div><h2>A home begins<br/>with a conversation.</h2><div className="micro">Planning &nbsp; · &nbsp; Materials &nbsp; · &nbsp; Construction<span>Design study</span></div></div>
  </div>
 </section>
}

// Five stages of a build. The section pins while each new photograph rises
// over the last, so scrolling reads like the house going up.
const stages=[
 ['excavation','Site preparation','We clear and set out the site, plan access for machinery and deliveries, and excavate for the footings.'],
 ['foundation','Groundworks','Drainage, reinforcement and the slab pour give the building a level, lasting base.'],
 ['steel','Structure','Floors, frames and steel go up in sequence, checked against the plans at every stage.'],
 ['brick','Lock-up','Brickwork, roofing, windows and doors close the building in against the weather.'],
 ['residence','Handover','Finishes, final inspections and a walkthrough together before you get the keys.']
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
