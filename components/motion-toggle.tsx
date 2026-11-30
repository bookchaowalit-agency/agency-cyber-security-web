'use client';

import { useEffect, useRef, useState } from 'react';

// WCAG 2.2.2: the home page loops animations, so people need a visible way to pause them.
// Sets data-motion="paused" on the page root (.v); app/ironveil.css pauses every animation under it.
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = ref.current?.closest('.v');
    if (!root) return;
    if (paused) root.setAttribute('data-motion', 'paused');
    else root.removeAttribute('data-motion');
  }, [paused]);

  return (
    <button ref={ref} type="button" className="iv-motion mono" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
      {paused ? 'เล่นภาพเคลื่อนไหว' : 'หยุดภาพเคลื่อนไหว'}
    </button>
  );
}
