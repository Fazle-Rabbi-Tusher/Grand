import React, { useState, useEffect } from 'react';

// Leave content visible for reduced motion, deep links and older browsers.
export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('revealed');
          observer.unobserve(target);
        }
      });
    });
    document
      .querySelectorAll('main .split>div,.facts,.sectionHead,.review,.preview,.stageImage')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const stages = [
  [
    'excavation',
    'Site preparation',
    'We clear and set out the site, plan access for machinery and deliveries, and excavate for the footings.',
  ],
  [
    'foundation',
    'Groundworks',
    'Drainage, reinforcement and the slab pour give the building a level, lasting base.',
  ],
  [
    'steel',
    'Structure',
    'Floors, frames and steel go up in sequence, checked against the plans at every stage.',
  ],
  ['brick', 'Lock-up', 'Brickwork, roofing, windows and doors close the building in against the weather.'],
  [
    'residence',
    'Handover',
    'Finishes, final inspections and a walkthrough together before you get the keys.',
  ],
];
export function Process({ start }) {
  const [stage, choose] = useState(0);
  return (
    <section id="process" className="division split" aria-label="Construction process">
      <div className="stageImage">
        <img
          key={stage}
          src={window.GRAND[stages[stage][0]]}
          alt={stages[stage][1] + ' concept'}
          loading="lazy"
        />
      </div>
      <div>
        <p className="micro label">Our process</p>
        <h2>
          From the <em>ground up.</em>
        </h2>
        <div className="stages">
          {stages.map(([key, name, body], i) => (
            <div key={key}>
              <button
                aria-expanded={stage === i}
                aria-disabled={stage === i}
                aria-controls={'step-' + key}
                onClick={() => choose(i)}
              >
                <span className="micro">0{i + 1}</span>
                {name}
                <span aria-hidden="true">{stage === i ? '−' : '+'}</span>
              </button>
              <p id={'step-' + key} hidden={stage !== i}>
                {body}
              </p>
            </div>
          ))}
        </div>
        <button className="line" onClick={() => start('New build')}>
          Plan your build
        </button>
      </div>
    </section>
  );
}
