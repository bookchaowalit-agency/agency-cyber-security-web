'use client';

import { useEffect, useRef, useState } from 'react';

// WCAG 2.2.2: the home page loops animations, so people need a visible way to pause them.
// A small labelled button at the corner of the hero visual (app/ironveil.css .iv-motion).
// Sets data-motion="paused" on the page root (.v); app/ironveil.css pauses every animation under it.
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  // Looping motion starts only once this control works (CSS keeps it paused until data-motion-ready is set).
  useEffect(() => {
    ref.current?.closest('.v')?.setAttribute('data-motion-ready', '1');
  }, []);

  useEffect(() => {
    const root = ref.current?.closest('.v');
    if (!root) return;
    if (paused) root.setAttribute('data-motion', 'paused');
    else root.removeAttribute('data-motion');
  }, [paused]);

  const label = paused ? 'เล่นภาพเคลื่อนไหว' : 'หยุดภาพเคลื่อนไหว';
  return (
    <button ref={ref} type="button" className="iv-motion mono" aria-label={label} onClick={() => setPaused((value) => !value)}>
      <svg width="8" height="10" viewBox="0 0 8 10" aria-hidden="true" focusable="false">
        {paused ? <path d="M0 0L8 5L0 10Z" fill="currentColor" /> : <path d="M0 0H3V10H0ZM5 0H8V10H5Z" fill="currentColor" />}
      </svg>
      <span>{paused ? 'เล่น' : 'หยุด'}</span>
    </button>
  );
}
