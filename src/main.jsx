import React,{useState,useEffect,useLayoutEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Frame} from './Frame.jsx';
import {OpeningStatement,Process,useTrack,quiet} from './Motion.jsx';

const art=window.GRAND, mail='info@grandconstructiongroup.com.au';
const services=[
 {name:'New homes',image:'residence',tag:'Residential',short:'Houses, duplexes, townhouses and granny flats.',body:'We work with your plans or bring design and construction together under one contract. We coordinate the trades from site preparation and structural work through to the last coat of paint.'},
 {name:'Commercial builds',image:'steel',tag:'Commercial',short:'Structural steel, metalwork, fencing, skylights and domes.',body:'We plan delivery around your site and business. Our team coordinates structural steel and custom metalwork, including fences and overhead glazing for commercial spaces.'},
 {name:'Renovations',image:'kitchen',tag:'Restoration',short:'Extensions, renovations and detailed restoration work.',body:'We help you decide what to keep and what to change. Our trades cover carpentry, flooring, tiling, rendering and painting, from one room to an entire property.'},
 {name:'Repairs & care',image:'brick',tag:'Maintenance',short:'Property maintenance, bathroom repairs and leaks.',body:'Tell us what has gone wrong and where. We look after residential properties and handle general building repairs including roofs, walls, floors and carpentry, as well as other repair work.'}
];
const delivery=[
 ['Design and build','We can coordinate the design and build under one contract. We work through your brief, architectural plans and materials before construction, with turnkey delivery available.'],
 ['Tailored contracts','Choose a lump sum, negotiated or cost plus arrangement to suit the scope of work. We also offer construction management, design and construction, and turnkey contracts.'],
 ['Project management','Bring us in at any stage, on projects large or small. We coordinate trades, manage schedules and design decisions, and check the value of proposed changes against your budget.']
];
const photos=[
 ['residence','Timber and sandstone home','New homes'],
 ['dining','Indoor dining terrace','Renovations'],
 ['kitchen','Monochrome kitchen','Renovations'],
 ['light','Crystal stairwell lighting','Interiors'],
 ['pool','Concrete pool shell','Construction'],
 ['paving','Patterned paving','Landscaping'],
 ['steel','Structural steelwork','Construction'],
 ['banquette','Built-in seating','Interiors'],
 ['driveway','Decorative driveway','Landscaping'],
 ['brick','Brickwork and framing','Construction'],
 ['foundation','Slab reinforcement','Groundworks'],
 ['excavation','Site preparation','Groundworks']
];
const clients=['Conversion Framework','ClickCenter','Health and People','Network Solutions','Digitalside','Switch Technologies'];
const reviews=[['We are extremely happy with the end result…','F & J Ricotta','Home renovation'],['The service that you provided was second to none.','A & M Martin','Changing builders'],['We have no hesitation to recommend…','R & A Flores','New home']];
const values=[
 ['Grounded','We give honest advice about the options and costs, and work through problems openly.'],
 ['Energetic','Each trade brings its own skills to the job. We check the details and take responsibility for the finish.'],
 ['Responsive','We stay available during the build and after handover. We involve you in decisions about your property.'],
 ['Always learning','We pair research with practical experience and support our people as they develop new skills.'],
 ['Fresh thinking','We compare materials, designs and techniques to find the best value for your budget.'],
 ['Open to change','Our young team explores new technology and more efficient building methods. We value integrity, balance, leadership and loyalty.']
];

function Logo(){
 return <a className="identity micro" href="#home" aria-label="Grand Construction Group home">
 <svg width="36" viewBox="0 0 64 59" fill="currentColor" aria-hidden="true"><path d="M1 27V16L32 1l31 15v11L32 12zM1 44V33l31-15 31 15v11L32 29zM25 38h6v7h-6zm9 0h6v7h-6zM25 48h6v7h-6zm9 0h6v7h-6z"/></svg>
 <span>Grand<span>Construction Group</span></span></a>
}
// Original architectural lettering, drawn as a single five-bay wordmark.
function Wordmark(){
 const letters=<g fill="currentColor" fillRule="evenodd">
   <path d="M42 0H158Q200 0 200 44V93H121V66H80V174H122V153H102V111H200V197Q200 240 158 240H42Q0 240 0 197V44Q0 0 42 0Z"/>
   <path d="M0 240V12Q0 0 12 0H157Q199 0 199 43V102Q199 130 171 141L205 240H120L91 154H79V240ZM79 59V103H118V59Z" transform="translate(214)"/>
   <path d="M0 240L32 26Q36 0 61 0H145Q171 0 174 26L207 240H126L123 202H83L80 240ZM90 147H116L107 64H99Z" transform="translate(432)"/>
   <path d="M0 240V12Q0 0 12 0H79L133 114V0H204V228Q204 240 192 240H125L71 128V240Z" transform="translate(652)"/>
   <path d="M0 240V0H143Q198 0 198 55V185Q198 240 143 240ZM79 64V176H119V64Z" transform="translate(870)"/>
  </g>;
 return <svg className="wordmark" viewBox="0 0 1068 240" role="img" aria-label="Grand">{letters}</svg>
}
const pad=n=>String(n).padStart(2,'0');
function Chapter({n,children,right}){return <div className="chapter micro"><span>{pad(n)} / 10 · {children}</span><span>{right}</span></div>}
function Clock(){
 const format=new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
 const [time,set]=useState(()=>format.format(new Date()));
 useEffect(()=>{let key=setInterval(()=>set(format.format(new Date())),10000);return()=>clearInterval(key)},[]);
 return <time>{time}</time>
}
function Arrow({angle=0}){
 return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={{transform:'rotate('+angle+'deg)'}}><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
}
function Cover({start}){
 const [menu,show]=useState(false),[index,setIndex]=useState(0);
 const slides=photos.slice(0,3);
 const move=delta=>setIndex(i=>(i+delta+slides.length)%slides.length);
 return <header id="home" className="cover night" onKeyDown={e=>{if(e.key==='Escape')show(false)}}>
  <div className="backdrop">{slides.map(([key,name],i)=><img key={key} className={i===index?'active':''} src={art[key]} fetchPriority={i?'low':'high'} alt="" />)}</div>
  <div className="mast">
   <Logo/>
   <button className="menuToggle" onClick={()=>show(!menu)} aria-controls="mainNav" aria-expanded={menu}>{menu?'Close':'Menu'}</button>
   <nav className={menu?'open':''} id="mainNav" onClick={()=>show(false)} aria-label="Primary">
    <a href="#company">About</a><a href="#services">Services</a><a href="#gallery">Projects</a><a href="#process">Process</a><a href="#contact">Contact</a>
   </nav>
   <button className="pill quote" onClick={()=>{show(false);start()}}>Get a quote</button>
  </div>
  <div className="introCopy">
   <div className="eyebrow micro">Sydney, NSW</div>
   <h1>Building Sydney<br/><span>since 1972.</span></h1>
   <p>Residential and commercial construction, renovations and repairs across Greater Sydney.</p>
   <div className="actions"><a className="pill" href="#gallery">View projects</a><a className="secondary" href="#services">Our services <Arrow angle={90}/></a></div>
  </div>
  <div className="heroFoot">
   <button className="round" aria-label="Previous concept" onClick={()=>move(-1)}><Arrow angle={180}/></button>
   <button className="round" aria-label="Next concept" onClick={()=>move(1)}><Arrow/></button>
   <div className="progress micro" aria-live="polite" aria-label={slides[index][1]}>{pad(index+1)}<span><i style={{width:100*(index+1)/slides.length+'%'}}/></span>{pad(slides.length)}</div>
   <a className="scrollLink micro" href="#work">Scroll to explore <Arrow angle={90}/></a>
  </div>
 </header>
}
function Rows({items,start}){
 return <div className="rows">{items.map(([label,text])=><details key={label}>
  <summary>{label}</summary><p>{text}</p>
  {start&&<button className="micro line" onClick={()=>start(label)}>Request a quote</button>}
 </details>)}</div>
}

function Office({showValues}){
 return <section className="paper division" id="company">
  <Chapter n={2} right="Est. 1972">The company</Chapter>
  <div className="split">
   <div><h2>Grand Construction<br/>Group.</h2>
    <p className="lead">We’re Sydney builders. Our team plans and carries out residential and commercial work, from new construction to detailed restoration.</p>
    <button className="micro line" onClick={showValues}>Our vision and values</button>
   </div>
   <div className="facts">
    <dl>{[['1972','Building since'],['100+','Workers'],['99%','Quality control pass rate']].map(([num,what])=><div key={num}><dt className="micro">{what}</dt><dd>{num}</dd></div>)}
    <div><dt className="micro">Industry membership</dt><dd><img src={art['mba-logo']} alt="Master Builders Association member"/></dd></div></dl>
    <figure><img loading="lazy" src={art.foundation} alt="Preparing formwork for a concrete slab"/><figcaption className="micro">Groundworks concept</figcaption></figure>
   </div>
  </div>
 </section>
}
function Services({select}){
 return <section className="night division" id="services">
  <Chapter n={3} right="Scope of work">Services</Chapter>
  <div className="sectionHead"><h2>What we build.<br/><span>What we look after.</span></h2><a className="micro line" href="#method">How we work</a></div>
  <div className="serviceGrid">{services.map((s,i)=><article key={s.name} style={{'--i':i}}>
   <Frame src={art[s.image]} alt={s.name} label="Details" onClick={()=>select(i)}/>
   <div className="meta micro"><span>{pad(i+1)}</span><span>{s.tag}</span></div>
   <h3><button onClick={()=>select(i)}>{s.name}</button></h3>
   <p>{s.short}</p>
  </article>)}</div>
  <p className="micro caption">Service illustrations</p>
 </section>
}
function Method({start}){
 const ref=useRef(null);
 useTrack(ref,(el,r,h,reduce)=>{
  const percent=reduce?1:Math.max(0,Math.min(1,(h-r.top-.38*el.offsetHeight)/(.85*h)));
  el.style.setProperty('--edge',((1-percent)*8)+'%');
 });
 return <section id="method" ref={ref} className="paper division">
  <Chapter n={4} right="Planning to handover">Our approach</Chapter>
  <div className="split">
   <div><h2>How we work.</h2><p className="lead">You might have a complete set of plans or a rough sketch. We’ll help you choose a contract, set a timeline and decide who manages each stage.</p></div>
   <Rows items={delivery} start={start}/>
  </div>
  <figure className="wideShot"><img loading="lazy" src={art.dining} alt="Design study of a dining room with timber ceiling"/><figcaption className="micro">Interior study · Sydney</figcaption></figure>
 </section>
}
function Journal({see}){
 const [all,set]=useState(false);
 return <section className="sand division" id="gallery">
  <Chapter n={5} right="AI design concepts">Projects</Chapter>
  <div className="sectionHead"><h2>Project concepts.</h2><button className="line micro" aria-expanded={all} onClick={()=>set(!all)}>{all?'Show selection':'All images ('+pad(photos.length)+')'}</button></div>
  <div className="journal">{photos.slice(0,all?photos.length:6).map(([key,name,cat],i)=>
   <article key={key} className={"piece "+key}>
    <Frame src={art[key]} alt={name} onClick={()=>see(i)}/>
    <div className="meta"><h3><button onClick={()=>see(i)}>{name}</button></h3><span className="micro">{pad(i+1)} / {pad(photos.length)}</span></div>
    <p className="micro">{cat}</p>
   </article>)}</div>
  {all&&<a href="#gallery" className="micro line" onClick={()=>set(false)}>Show selection</a>}
 </section>
}

function Build({start}){
 const ref=useRef(null);
 useTrack(ref,(el,b,h,reduced)=>el.style.setProperty('--shift',reduced?'0px':(-.32*(h-b.top))+'px'));
 return <div className="night"><div className="ticker" ref={ref} aria-hidden="true"><span>Building Sydney <em>since 1972.</em> Building Sydney <em>since 1972.</em> Building Sydney <em>since 1972.</em></span></div>
 <Process stamp={<Chapter n={6} right="Groundwork to handover">The build</Chapter>} start={start}/></div>
}
function Reviews(){
 const [index,set]=useState(0);
 return <section id="reviews" className="paper division">
  <Chapter n={7} right="Testimonials">Clients</Chapter>
  <div className="split">
   <h2>In their words.</h2>
   <div className="review"><div aria-live="polite" key={index}><blockquote>“{reviews[index][0]}”</blockquote><p className="micro">{reviews[index][1]} · {reviews[index][2]}</p></div>
    <div className="reviewControl"><button className="round" aria-label="Previous testimonial" onClick={()=>set((index+2)%3)}>‹</button>
    <span className="micro">{pad(index+1)} / 03</span><button className="round" aria-label="Next testimonial" onClick={()=>set((index+1)%3)}>›</button></div>
   </div>
  </div>
  <div className="logos">{clients.map((label,i)=><img key={label} alt={label} src={art['client-'+(i+1)]} loading="lazy"/>)}</div>
 </section>
}
function Questions(){
 const questions=[
  ['Which areas do you cover?','We work across the Sydney metropolitan area, including the outer suburbs.'],
  ['What kinds of work can I enquire about?',<>Talk to us about a new home, duplex, townhouse, granny flat, extension or commercial project. We also handle property maintenance, leaks and general repairs to bathrooms, floors, walls, roofs and carpentry. <a href="#services">View services</a></>],
  ['How do I apply for a job?',<>Send your CV to <a href={'mailto:'+mail+'?subject=Job%20application'}>{mail}</a>.</>]
 ];
 return <section className="sand division" id="faq"><Chapter n={8} right="Questions & answers">FAQs</Chapter>
 <div className="split"><h2>Before you start.</h2><Rows items={questions}/></div></section>
}
function Contact({start}){
 return <footer id="contact" className="night division">
  <Chapter n={9} right="Get in touch">Contact</Chapter>
  <div className="split">
   <div><h2>Start a project.</h2><button className="pill" onClick={()=>start()}>Get a quote</button></div>
   <address>
    <a href="tel:1300311559">1300 311 559</a>
    <a href={'mailto:'+mail}>{mail}</a>
    <a href="https://www.google.com/maps/search/?api=1&query=The+Trust+Building+155+King+Street+Sydney+NSW" target="_blank" rel="noreferrer">Suite 703, Level 7, The Trust Building<br/>155 King Street, Sydney NSW</a>
    <a className="micro" href="https://grandconstructiongroup.com.au/" target="_blank" rel="noreferrer">www.grandconstructiongroup.com.au</a>
   </address>
  </div>
  <div className="endNav micro"><span>10 / 10 · Grand Construction Group</span><span>Sydney · <Clock/></span><a href="#process">How we build</a><a href="#home">Back to top</a></div>
  <a href="#home" className="endMark" aria-label="Grand Construction Group home"><Wordmark/></a>
  <div className="legal micro"><span>© 2026 Grand Construction Group</span><span>Est. 1972</span></div>
 </footer>
}

function Modal({onClose,title,children,kind='',keys}){
 const ref=useRef(null);
 useLayoutEffect(()=>{const dialog=ref.current;dialog.showModal();return()=>dialog.close()},[]);
 return <dialog className={'panel '+kind} aria-label={title} ref={ref} onCancel={e=>{e.preventDefault();onClose()}} onKeyDown={keys}
  onClick={e=>{if(e.target===e.currentTarget){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)onClose()}}}>
  <button className="round dismiss" aria-label="Close" onClick={onClose}>×</button>{children}
 </dialog>
}
function Enquiry({topic}){
 const [draft,setDraft]=useState(null),[notice,setNotice]=useState('');
 const submit=e=>{
  e.preventDefault();const d=new FormData(e.currentTarget);const field=n=>String(d.get(n)).trim();
  if(!field('message')){e.target.elements.message.setCustomValidity('Please add a description.');e.target.reportValidity();return}
  setDraft({subject:field('subject'),body:field('message')+'\n\n'+field('first')+' '+field('last')+'\n'+field('phone')+'\n'+field('email')});
  e.currentTarget.closest('dialog').scrollTop=0;
 };
 async function copy(){
  const details=draft.subject+'\n\n'+draft.body;
  try{await navigator.clipboard.writeText(details);setNotice('Copied. Paste the details into your email.')}
  catch{const r=document.createRange();r.selectNodeContents(document.querySelector('.enquiry pre'));getSelection().removeAllRanges();getSelection().addRange(r);setNotice(document.execCommand('copy')?'Copied.':'Details selected. Choose Copy.')}
 }
 return <div className="enquiry">
  <p className="micro">Grand Construction Group</p>
  <h2>{draft?'Your enquiry.':'Start a project.'}</h2>
  <form onSubmit={submit} hidden={!!draft}>
   <label>First name<input name="first" pattern=".*\S.*" autoComplete="given-name" required maxLength={70}/></label>
   <label>Last name<input name="last" pattern=".*\S.*" autoComplete="family-name" required maxLength={70}/></label>
   <label>Email<input type="email" name="email" autoComplete="email" required maxLength={160}/></label>
   <label>Phone<input type="tel" name="phone" autoComplete="tel" pattern=".*[0-9].*" required maxLength={30}/></label>
   <label className="wideField">Subject<input name="subject" pattern=".*\S.*" defaultValue={topic} maxLength={100} required/></label>
   <label className="wideField">Message<textarea name="message" rows={4} maxLength={1200} required placeholder="What are you planning, and in which suburb?" onChange={e=>e.currentTarget.setCustomValidity('')}/></label>
   <div className="wideField draftOptions"><button className="pill" type="submit">Review email</button><small>You’ll send this from your email app.</small></div>
  </form>
  {draft&&<div className="draft"><p>To {mail}</p><pre tabIndex="0">{draft.subject+'\n\n'+draft.body}</pre>
   <div className="draftOptions"><a className="pill" href={'mailto:'+mail+'?subject='+encodeURIComponent(draft.subject)+'&body='+encodeURIComponent(draft.body)}>Open email app</a>
   <button className="micro line" onClick={copy}>Copy details</button>
   <button className="micro line" onClick={()=>{setDraft(null);setNotice('')}}>Edit</button></div>
   <p role="status">{notice||'Send from your email app, or copy these details into webmail.'}</p>
  </div>}
 </div>
}
// Content eases up into place the first time it enters the viewport.
// Nothing is hidden unless this runs, and reduced motion skips it entirely.
const risers='.division .sectionHead,.split>*,.serviceGrid article,.piece,.wideShot,.logos,.endMark,.ruleRow';
function useReveal(){
 useEffect(()=>{
  if(quiet.matches||!('IntersectionObserver' in window))return;
  document.documentElement.classList.add('motion');
  const seen=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  const scan=()=>document.querySelectorAll(risers).forEach(el=>{if(!el.classList.contains('rise')){el.classList.add('rise');seen.observe(el)}});
  scan();
  const grow=new MutationObserver(scan);grow.observe(document.getElementById('root'),{childList:true,subtree:true});
  return ()=>{seen.disconnect();grow.disconnect();document.documentElement.classList.remove('motion')}
 },[]);
}
function App(){
 const [popup,setPopup]=useState(null);
 const close=()=>setPopup(null);
 useReveal();
 const start=(topic='Quote request')=>setPopup({kind:'contact',topic});
 const see=i=>setPopup({kind:'photo',i:(i+photos.length)%photos.length});
 const i=popup?.i,selected=services[i],photo=photos[i];
 const touch=useRef(0);
 return <>
  <a href="#services" className="skip">Skip to services</a>
  <Cover start={start}/>
  <main>
   <OpeningStatement stamp={<Chapter n={1} right="Sydney, NSW">Our work</Chapter>}/>
   <Office showValues={()=>setPopup({kind:'values'})}/>
   <Services select={i=>setPopup({kind:'service',i})}/>
   <Method start={start}/>
   <Journal see={see}/>
   <Build start={start}/>
   <Reviews/>
   <Questions/>
  </main>
  <Contact start={start}/>
  {popup?.kind==='contact'&&<Modal title="Quote enquiry" onClose={close}><Enquiry topic={popup.topic}/></Modal>}
  {popup?.kind==='values'&&<Modal title="Our approach" onClose={close}>
    <p className="micro">About us</p><h2>Our values.</h2>
    <p>We bring ideas from around the world to local projects. Careful planning helps us meet deadlines, improve energy efficiency and choose sustainable materials and methods that are easy to maintain.</p>
    <dl>{values.map(([label,text])=><div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
   </Modal>}
  {popup?.kind==='service'&&<Modal title={selected.name} kind="serviceDetail" onClose={close}><figure>
    <img src={art[selected.image]} alt=""/><figcaption className="micro">Illustration · {selected.tag}</figcaption></figure>
    <div><p className="micro">Services · {pad(i+1)}</p><h2>{selected.name}.</h2>
    <p>{selected.short}</p><p>{selected.body}</p>
    <button className="pill" onClick={()=>start(selected.name)}>Request a quote</button></div></Modal>}
  {popup?.kind==='photo'&&<Modal kind="lightbox" title="AI design concepts" onClose={close} keys={e=>{if(e.key==='ArrowLeft')see(i-1);if(e.key==='ArrowRight')see(i+1)}}>
    <img alt={photo[1]} src={art[photo[0]]} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>64)see(i+(dx<0?1:-1))}}/>
    <div><button className="round" aria-label="Previous photo" onClick={()=>see(i-1)}>‹</button><span aria-live="polite">{photo[1]}<small className="micro">{pad(i+1)} / {pad(photos.length)}</small></span><button className="round" aria-label="Next photo" onClick={()=>see(i+1)}>›</button></div>
   </Modal>}
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);
