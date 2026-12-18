import React, { useState, useEffect, useRef } from 'react';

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

export function WatchBuild({ onClick }) {
  return (
    <button className="watch" onClick={onClick} aria-haspopup="dialog">
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="13" stroke="currentColor" />
        <path fill="currentColor" d="M11 9l8 5-8 5z" />
      </svg>
      Watch the build
    </button>
  );
}

// The 3D render is a silent, constant-rate film. Stage boundaries are zero-based.
const fps = 16;
const frameCount = 120;
const stageStarts = [0, 15, 35, 67, 90];
const frameAt = (time) => Math.min(frameCount - 1, Math.floor(time * fps));

export function BuildVideo() {
  const ref = useRef(null);
  const [frame, setFrame] = useState(0);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const stage = stageStarts.filter((first) => first <= frame).length - 1;

  // Keep the short film seekable even on static hosts without HTTP range support.
  useEffect(() => {
    const video = ref.current;
    const source = window.GRAND.buildVideo;
    if (source.startsWith('data:') || location.protocol === 'file:') {
      video.src = source;
      return;
    }
    const controller = new AbortController();
    let url;
    async function load() {
      try {
        const response = await fetch(source, { signal: controller.signal });
        if (!response.ok) throw new Error('Video unavailable');
        const blob = await response.blob();
        if (controller.signal.aborted) return;
        url = URL.createObjectURL(blob);
        video.src = url;
      } catch {
        if (!controller.signal.aborted) video.src = source;
      }
    }
    load();
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video.requestVideoFrameCallback) return;
    let id;
    function update(now, { mediaTime }) {
      setFrame(frameAt(mediaTime));
      id = video.requestVideoFrameCallback(update);
    }
    id = video.requestVideoFrameCallback(update);
    return () => video.cancelVideoFrameCallback(id);
  }, []);

  function step(delta) {
    const video = ref.current;
    video.pause();
    const next = Math.max(0, Math.min(frameCount - 1, frameAt(video.currentTime) + delta));
    // Seek inside the frame to avoid rounding onto its neighbour.
    video.currentTime = (next + 0.5) / fps;
    setFrame(next);
  }

  return (
    <>
      <video
        ref={ref}
        controls
        autoPlay
        muted
        playsInline
        aria-label="3D model of a two-storey home being built from foundations to handover"
        onLoadedData={() => setReady(true)}
        onTimeUpdate={({ currentTarget }) => {
          if (!currentTarget.requestVideoFrameCallback) setFrame(frameAt(currentTarget.currentTime));
        }}
        onError={() => setFailed(true)}
      />
      <div className="filmBar">
        {failed ? (
          <a href={window.GRAND.buildVideo} download="Grand-build.mp4">Download the 3D build video (MP4)</a>
        ) : (
          <>
            <span>{ready ? stages[stage][1] : 'Loading…'}</span>
            <button className="round" aria-label="Previous frame" disabled={!frame} onClick={() => step(-1)}>
              <FrameIcon />
            </button>
            <span className="micro">{String(frame + 1).padStart(3, '0')} / {frameCount}</span>
            <button
              className="round"
              aria-label="Next frame"
              disabled={!ready || frame === frameCount - 1}
              onClick={() => step(1)}
            >
              <FrameIcon forward />
            </button>
          </>
        )}
      </div>
    </>
  );
}

function FrameIcon({ forward }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={forward ? 'M19 4v16M5 4l11 8-11 8z' : 'M5 4v16M19 4 8 12l11 8z'}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function Process({ start, watch }) {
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
        <WatchBuild onClick={watch} />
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
