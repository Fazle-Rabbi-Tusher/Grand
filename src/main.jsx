import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Frame } from './Frame.jsx';
import { BuildVideo, Process, WatchBuild, useReveal } from './Motion.jsx';

const art = window.GRAND,
  mail = 'info@grandconstructiongroup.com.au';
const services = [
  {
    name: 'New homes',
    image: 'residence',
    tag: 'Residential',
    short: 'Houses, duplexes, townhouses and granny flats.',
    body: 'We work with your plans or bring design and construction together under one contract. We coordinate the trades from site preparation and structural work through to the last coat of paint.',
  },
  {
    name: 'Commercial builds',
    image: 'atrium',
    tag: 'Commercial',
    short: 'Structural steel, metalwork, fencing, skylights and domes.',
    body: 'We plan delivery around your site and business. Our team coordinates structural steel and custom metalwork, including fences and overhead glazing for commercial spaces.',
  },
  {
    name: 'Renovations',
    image: 'kitchen',
    tag: 'Restoration',
    short: 'Extensions, renovations and detailed restoration work.',
    body: 'We help you decide what to keep and what to change. Our trades cover carpentry, flooring, tiling, rendering and painting, from one room to an entire property.',
  },
  {
    name: 'Repairs & care',
    image: 'brick',
    tag: 'Maintenance',
    short: 'Property maintenance, bathroom repairs and leaks.',
    body: 'Tell us what has gone wrong and where. We look after residential properties and handle general building repairs including roofs, walls, floors and carpentry, as well as other repair work.',
  },
];
const delivery = [
  [
    'Design and build',
    'We can coordinate the design and build under one contract. We work through your brief, architectural plans and materials before construction, with turnkey delivery available.',
  ],
  [
    'Tailored contracts',
    'Choose a lump sum, negotiated or cost plus arrangement to suit the scope of work. We also offer construction management, design and construction, and turnkey contracts.',
  ],
  [
    'Project management',
    'Bring us in at any stage, on projects large or small. We coordinate trades, manage schedules and design decisions, and check the value of proposed changes against your budget.',
  ],
];
const photos = [
  ['harbour', 'Harbour house', 'Residential'],
  ['atrium', 'Sculpted atrium', 'Commercial'],
  ['residence', 'Timber and sandstone', 'Residential'],
  ['dining', 'Indoor dining terrace', 'Interiors'],
  ['kitchen', 'Monochrome kitchen', 'Interiors'],
  ['banquette', 'Built-in seating', 'Interiors'],
  ['light', 'Crystal stairwell lighting', 'Interiors'],
  ['pool', 'Concrete pool shell', 'Construction'],
  ['paving', 'Patterned paving', 'Landscaping'],
  ['steel', 'Structural steelwork', 'Construction'],
  ['driveway', 'Decorative driveway', 'Landscaping'],
  ['brick', 'Brickwork and framing', 'Construction'],
  ['foundation', 'Slab reinforcement', 'Construction'],
  ['excavation', 'Site preparation', 'Construction'],
];
const categories = ['All', ...new Set(photos.map((photo) => photo[2]))];
const slides = photos.slice(0, 3);
const pad = (n) => String(n).padStart(2, '0');

const clients = [
  'Conversion Framework',
  'ClickCenter',
  'Health and People',
  'Network Solutions',
  'Digitalside',
  'Switch Technologies',
];
const reviews = [
  ['We are extremely happy with the end result…', 'F & J Ricotta', 'Home renovation'],
  ['The service that you provided was second to none.', 'A & M Martin', 'Changing builders'],
  ['We have no hesitation to recommend…', 'R & A Flores', 'New home'],
];
const values = [
  ['Grounded', 'We give honest advice about the options and costs, and work through problems openly.'],
  [
    'Energetic',
    'Each trade brings its own skills to the job. We check the details and take responsibility for the finish.',
  ],
  [
    'Responsive',
    'We stay available during the build and after handover. We involve you in decisions about your property.',
  ],
  [
    'Always learning',
    'We pair research with practical experience and support our people as they develop new skills.',
  ],
  ['Fresh thinking', 'We compare materials, designs and techniques to find the best value for your budget.'],
  [
    'Open to change',
    'Our young team explores new technology and more efficient building methods. We value integrity, balance, leadership and loyalty.',
  ],
];

function Logo({ onClick }) {
  return (
    <a onClick={onClick} className="identity" href="#home" aria-label="Grand Construction Group home">
      <svg width="49" viewBox="0 0 64 59" fill="currentColor" aria-hidden="true">
        <path d="M1 27V16L32 1l31 15v11L32 12zM1 44V33l31-15 31 15v11L32 29zM25 38h6v7h-6zm9 0h6v7h-6zM25 48h6v7h-6zm9 0h6v7h-6z" />
      </svg>
      <span>
        Grand<small>Construction Group</small>
      </span>
    </a>
  );
}
function Label({ children }) {
  return <p className="micro label">{children}</p>;
}

function Clock() {
  const format = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Sydney',
    hourCycle: 'h23',
    hour: '2-digit',
    minute: '2-digit',
  });
  const [time, set] = useState(() => format.format(new Date()));
  useEffect(() => {
    let key = setInterval(() => set(format.format(new Date())), 10000);
    return () => clearInterval(key);
  }, []);
  return <time>{time}</time>;
}
function Arrow({ angle = 0 }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      style={{ transform: 'rotate(' + angle + 'deg)' }}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
function Cover({ start, watch }) {
  const [menu, show] = useState(false),
    [index, setIndex] = useState(0);
  const toggle = useRef(null),
    touch = useRef(null);
  const move = (delta) => setIndex((i) => (i + delta + slides.length) % slides.length);
  function closeMenu() {
    show(false);
    toggle.current.focus();
  }
  return (
    <header
      id="home"
      className="cover"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && menu) closeMenu();
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0];
      }}
      onTouchEnd={(e) => {
        if (!touch.current || menu) return;
        const dx = e.changedTouches[0].clientX - touch.current.clientX;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - touch.current.clientY))
          move(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="backdrop">
        {slides.map(([key, name], i) => (
          <img
            key={key}
            className={i === index ? 'active' : ''}
            src={art[key]}
            fetchPriority={i ? 'low' : 'high'}
            alt=""
          />
        ))}
      </div>
      <div
        className={'mast ' + (menu ? 'expanded' : '')}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) show(false);
        }}
      >
        <Logo onClick={() => show(false)} />
        <button
          ref={toggle}
          className="menuToggle"
          onClick={() => show(!menu)}
          aria-controls="mainNav"
          aria-expanded={menu}
          aria-label={menu ? 'Close menu' : 'Open menu'}
        >
          <i />
          <i />
        </button>
        <nav id="mainNav" onClick={() => show(false)} aria-label="Primary">
          <a href="#company">About</a>
          <a href="#gallery">Projects</a>
          <a href="#services">Services</a>
          <a href="#process">Our process</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="pill quote"
          onClick={() => {
            show(false);
            start();
          }}
        >
          Start a project
        </button>
      </div>
      <div className="introCopy">
        <Label>Residential &amp; commercial builders</Label>
        <h1>
          Building Sydney
          <br />
          <em>since 1972.</em>
        </h1>
        <div className="heroActions">
          <a className="pill explore" href="#gallery">
            Explore projects <Arrow angle={45} />
          </a>
          <WatchBuild onClick={watch} />
        </div>
      </div>
      <div className="heroFoot">
        <a className="scrollLink micro" href="#company">
          <Arrow angle={90} />
          Scroll to discover
        </a>
        <div className="controls">
          <div className="progress" aria-live="polite" aria-atomic="true">
            <span className="sr">{slides[index][1]}, concept </span>
            {pad(index + 1)}
            <div>
              <i
                style={{ width: 100 / slides.length + '%', transform: 'translateX(' + 100 * index + '%)' }}
              />
            </div>
            <span>{pad(slides.length)}</span>
          </div>
          <button className="round" aria-label="Previous concept" onClick={() => move(-1)}>
            <Arrow angle={180} />
          </button>
          <button className="round" aria-label="Next concept" onClick={() => move(1)}>
            <Arrow />
          </button>
        </div>
      </div>
    </header>
  );
}

function Rows({ items, start }) {
  return (
    <div className="rows">
      {items.map(([label, text]) => (
        <details key={label}>
          <summary>{label}</summary>
          <p>{text}</p>
          {start && (
            <button className="line" onClick={() => start(label)}>
              Request a quote
            </button>
          )}
        </details>
      ))}
    </div>
  );
}

function Office({ showValues }) {
  return (
    <section className="division" id="company">
      <div className="split">
        <div>
          <Label>About Grand</Label>
        </div>
        <div>
          <h2>
            Over five decades of building <em>across Sydney.</em>
          </h2>
          <p className="lead">
            At Grand Construction Group, we build new homes, renovate existing ones and fit out commercial
            spaces. Our team coordinates the trades from the first site visit to the final walkthrough.
          </p>
          <button className="line" onClick={showValues}>
            Our vision and values <Arrow angle={-45} />
          </button>
        </div>
      </div>
      <dl className="facts">
        {[
          ['1972', 'Established'],
          ['100+', 'Workers'],
          ['99%', 'Quality control pass rate'],
        ].map(([num, what]) => (
          <div key={num}>
            <dt className="micro">{what}</dt>
            <dd>{num}</dd>
          </div>
        ))}
        <div>
          <dt className="sr">Industry membership</dt>
          <dd>
            <img loading="lazy" src={art['mba-logo']} alt="Master Builders Association member" />
          </dd>
        </div>
      </dl>
    </section>
  );
}
function Services({ select }) {
  const [preview, setPreview] = useState(0);
  return (
    <section className="division night split" id="services">
      <div>
        <Label>Our services</Label>
        <h2>
          What we <em>do.</em>
        </h2>
        <div className="serviceGrid">
          {services.map((s, i) => (
            <button
              key={s.name}
              className={preview === i ? 'current' : ''}
              onMouseEnter={() => setPreview(i)}
              onFocus={() => setPreview(i)}
              onClick={() => select(i)}
            >
              <span className="micro">{pad(i + 1)}</span>
              {s.name}
              <Arrow angle={-45} />
            </button>
          ))}
        </div>
      </div>
      <figure className="preview">
        {services.map((s, i) => (
          <img
            loading="lazy"
            src={art[s.image]}
            key={s.name}
            className={preview === i ? 'active' : ''}
            alt=""
          />
        ))}
        <figcaption>{services[preview].short}</figcaption>
      </figure>
    </section>
  );
}
function Method({ start }) {
  return (
    <section id="method" className="division split">
      <div>
        <Label>Our approach</Label>
        <h2>
          Planning your <em>build.</em>
        </h2>
      </div>
      <Rows items={delivery} start={start} />
    </section>
  );
}
function Journal({ see }) {
  const [category, filter] = useState('All'),
    [expanded, expand] = useState(false);
  const selection = category === 'All' ? photos : photos.filter((photo) => photo[2] === category);
  return (
    <section className="division" id="gallery">
      <div className="sectionHead">
        <div>
          <Label>AI design concepts</Label>
          <h2>
            Project <em>gallery.</em>
          </h2>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((name) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => {
                filter(name);
                expand(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="journal">
        {selection.slice(0, expanded ? selection.length : 4).map(([key, name, cat], i) => (
          <article key={key} className={'piece ' + key}>
            <Frame src={art[key]} alt={name} onClick={() => see(i, selection)} />
            <div className="meta">
              <h3>
                <button onClick={() => see(i, selection)}>{name}</button>
              </h3>
              <span className="micro">{cat}</span>
            </div>
          </article>
        ))}
      </div>
      {selection.length > 4 && (
        <button
          className="pill more"
          aria-expanded={expanded}
          onClick={() => {
            if (expanded) document.getElementById('gallery').scrollIntoView();
            expand(!expanded);
          }}
        >
          {expanded ? 'Show selection' : 'View all ' + selection.length + ' images'}
          <Arrow angle={expanded ? -90 : 90} />
        </button>
      )}
    </section>
  );
}

function Reviews() {
  const [index, setIndex] = useState(0);
  return (
    <section id="reviews" className="paper division">
      <Label>Client testimonials</Label>
      <div className="review">
        <div aria-live="polite" key={index}>
          <blockquote>“{reviews[index][0]}”</blockquote>
          <p className="micro">
            {reviews[index][1]} · {reviews[index][2]}
          </p>
        </div>
        <div className="controls">
          <button
            className="round"
            aria-label="Previous testimonial"
            onClick={() => setIndex((index + reviews.length - 1) % reviews.length)}
          >
            <Arrow angle={180} />
          </button>
          <span className="micro">
            {pad(index + 1)} / {pad(reviews.length)}
          </span>
          <button
            className="round"
            aria-label="Next testimonial"
            onClick={() => setIndex((index + 1) % reviews.length)}
          >
            <Arrow />
          </button>
        </div>
      </div>
      <div className="logos">
        {clients.map((label, i) => (
          <img key={label} alt={label} src={art['client-' + (i + 1)]} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
function Questions() {
  const questions = [
    [
      'Which areas do you cover?',
      'We work across the Sydney metropolitan area, including the outer suburbs.',
    ],
    [
      'What kinds of work can I enquire about?',
      <>
        Talk to us about a new home, duplex, townhouse, granny flat, extension or commercial project. We also
        handle property maintenance, leaks and general repairs to bathrooms, floors, walls, roofs and
        carpentry. <a href="#services">View services</a>
      </>,
    ],
    [
      'How do I apply for a job?',
      <>
        Send your CV to <a href={'mailto:' + mail + '?subject=Job%20application'}>{mail}</a>.
      </>,
    ],
  ];
  return (
    <section className="division split" id="faq">
      <div>
        <Label>FAQs</Label>
        <h2>
          Before you <em>start.</em>
        </h2>
      </div>
      <Rows items={questions} />
    </section>
  );
}
function Contact({ start }) {
  return (
    <footer id="contact" className="night division">
      <div className="split">
        <div>
          <Label>Get in touch</Label>
          <h2>
            Start a <em>project.</em>
          </h2>
          <button className="pill" onClick={() => start()}>
            Get a quote
          </button>
        </div>
        <address>
          <a href="tel:1300311559">1300 311 559</a>
          <a href={'mailto:' + mail}>{mail}</a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=The+Trust+Building+155+King+Street+Sydney+NSW"
            target="_blank"
            rel="noreferrer"
          >
            Suite 703, Level 7, The Trust Building
            <br />
            155 King Street, Sydney NSW
          </a>
          <a className="micro" href="https://grandconstructiongroup.com.au/" target="_blank" rel="noreferrer">
            www.grandconstructiongroup.com.au
          </a>
        </address>
      </div>
      <div className="endNav">
        <Logo />
        <span>
          Sydney · <Clock />
        </span>
        <a href="#home">
          Back to top <Arrow angle={-90} />
        </a>
      </div>
      <div className="legal">
        <span>© 2026 Grand Construction Group</span>
        <span>AI concept imagery</span>
      </div>
    </footer>
  );
}

function Modal({ onClose, title, children, kind = '', keys }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className={'panel ' + kind}
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={keys}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const b = e.target.getBoundingClientRect();
          if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
            onClose();
        }
      }}
    >
      <button className="round dismiss" aria-label="Close" onClick={onClose}>
        ×
      </button>
      {children}
    </dialog>
  );
}
function Enquiry({ topic }) {
  const [draft, setDraft] = useState(null),
    [notice, setNotice] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const field = (n) => String(d.get(n)).trim();
    if (!field('message')) {
      e.target.elements.message.setCustomValidity('Please add a description.');
      e.target.reportValidity();
      return;
    }
    setDraft({
      subject: field('subject'),
      body:
        field('message') +
        '\n\n' +
        field('first') +
        ' ' +
        field('last') +
        '\n' +
        field('phone') +
        '\n' +
        field('email'),
    });
    e.currentTarget.closest('dialog').scrollTop = 0;
  };
  async function copy() {
    const details = draft.subject + '\n\n' + draft.body;
    try {
      await navigator.clipboard.writeText(details);
      setNotice('Copied. Paste the details into your email.');
    } catch {
      const r = document.createRange();
      r.selectNodeContents(document.querySelector('.enquiry pre'));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      setNotice(document.execCommand('copy') ? 'Copied.' : 'Details selected. Choose Copy.');
    }
  }
  return (
    <div className="enquiry">
      <p className="micro">Grand Construction Group</p>
      <h2>
        {draft ? (
          <>
            Your <em>enquiry.</em>
          </>
        ) : (
          <>
            Start a <em>project.</em>
          </>
        )}
      </h2>
      <form onSubmit={submit} hidden={!!draft}>
        <label>
          First name
          <input name="first" pattern=".*\S.*" autoComplete="given-name" required maxLength={70} />
        </label>
        <label>
          Last name
          <input name="last" pattern=".*\S.*" autoComplete="family-name" required maxLength={70} />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required maxLength={160} />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" autoComplete="tel" pattern=".*[0-9].*" required maxLength={30} />
        </label>
        <label className="wideField">
          Subject
          <input
            list="subjects"
            name="subject"
            pattern=".*\S.*"
            defaultValue={topic}
            maxLength={100}
            required
          />
        </label>
        <datalist id="subjects">
          {services.map((s) => (
            <option key={s.name} value={s.name} />
          ))}
        </datalist>
        <label className="wideField">
          Message
          <textarea
            name="message"
            rows={4}
            maxLength={1200}
            required
            placeholder="What are you planning, and in which suburb?"
            onChange={(e) => e.currentTarget.setCustomValidity('')}
          />
        </label>
        <div className="wideField draftOptions">
          <button className="pill" type="submit">
            Review email
          </button>
          <small>You’ll send this from your email app.</small>
        </div>
      </form>
      {draft && (
        <div className="draft">
          <p>To {mail}</p>
          <pre tabIndex="0">{draft.subject + '\n\n' + draft.body}</pre>
          <div className="draftOptions">
            <a
              className="pill"
              href={
                'mailto:' +
                mail +
                '?subject=' +
                encodeURIComponent(draft.subject) +
                '&body=' +
                encodeURIComponent(draft.body)
              }
            >
              Open email app
            </a>
            <button className="line" onClick={copy}>
              Copy details
            </button>
            <button
              className="line"
              onClick={() => {
                setDraft(null);
                setNotice('');
              }}
            >
              Edit
            </button>
          </div>
          <p role="status">{notice || 'Send from your email app, or copy these details into webmail.'}</p>
        </div>
      )}
    </div>
  );
}

function App() {
  const [popup, setPopup] = useState(null);
  const close = () => setPopup(null);
  useReveal();
  const start = (topic = 'Quote request') => setPopup({ kind: 'contact', topic });
  const watch = () => setPopup({ kind: 'build' });
  const collection = popup?.collection || photos;
  const see = (i, list = collection) =>
    setPopup({ kind: 'photo', collection: list, i: (i + list.length) % list.length });
  const i = popup?.i,
    selected = services[i],
    photo = collection[i];
  const touch = useRef(0);
  return (
    <>
      <a href="#services" className="skip">
        Skip to services
      </a>
      <Cover start={start} watch={watch} />
      <main>
        <Office showValues={() => setPopup({ kind: 'values' })} />
        <Journal see={see} />
        <Services select={(i) => setPopup({ kind: 'service', i })} />
        <Method start={start} />
        <Process start={start} watch={watch} />

        <Reviews />
        <Questions />
      </main>
      <Contact start={start} />
      {popup?.kind === 'build' && (
        <Modal title="3D construction sequence" kind="buildFilm" onClose={close}>
          <BuildVideo />
        </Modal>
      )}
      {popup?.kind === 'contact' && (
        <Modal title="Quote enquiry" onClose={close}>
          <Enquiry topic={popup.topic} />
        </Modal>
      )}
      {popup?.kind === 'values' && (
        <Modal title="Our approach" onClose={close}>
          <p className="micro">About us</p>
          <h2>Our values.</h2>
          <p>
            We bring ideas from around the world to local projects. Careful planning helps us meet deadlines,
            improve energy efficiency and choose sustainable materials and methods that are easy to maintain.
          </p>
          <dl>
            {values.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </Modal>
      )}
      {popup?.kind === 'service' && (
        <Modal title={selected.name} kind="serviceDetail" onClose={close}>
          <figure>
            <img src={art[selected.image]} alt="" />
            <figcaption className="micro">Illustration · {selected.tag}</figcaption>
          </figure>
          <div>
            <p className="micro">Services · {pad(i + 1)}</p>
            <h2>{selected.name}.</h2>
            <p>{selected.short}</p>
            <p>{selected.body}</p>
            <button className="pill" onClick={() => start(selected.name)}>
              Request a quote
            </button>
          </div>
        </Modal>
      )}
      {popup?.kind === 'photo' && (
        <Modal
          kind="lightbox"
          title="AI design concepts"
          onClose={close}
          keys={(e) => {
            if (e.key === 'ArrowLeft') see(i - 1);
            if (e.key === 'ArrowRight') see(i + 1);
          }}
        >
          <img
            alt={photo[1]}
            src={art[photo[0]]}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 64) see(i + (dx < 0 ? 1 : -1));
            }}
          />
          <div>
            <button
              className="round"
              disabled={collection.length === 1}
              aria-label="Previous photo"
              onClick={() => see(i - 1)}
            >
              <Arrow angle={180} />
            </button>
            <span aria-live="polite">
              {photo[1]}
              <small className="micro">
                AI concept · {pad(i + 1)} / {pad(collection.length)}
              </small>
            </span>
            <button
              className="round"
              disabled={collection.length === 1}
              aria-label="Next photo"
              onClick={() => see(i + 1)}
            >
              <Arrow />
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
