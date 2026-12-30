'use client';

import { useEffect, useRef, useState } from 'react';
import { AUTUMN } from './audio-data';

const TARGET_VOLUME = 0.18;

export default function Music() {
  const ref = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<number | null>(null);
  const [on, setOn] = useState(false);

  const fadeIn = () => {
    const audio = ref.current;
    if (!audio) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    audio.volume = 0;
    fadeRef.current = window.setInterval(() => {
      if (!ref.current) return;
      const next = Math.min(TARGET_VOLUME, ref.current.volume + 0.02);
      ref.current.volume = next;
      if (next >= TARGET_VOLUME && fadeRef.current) {
        window.clearInterval(fadeRef.current);
        fadeRef.current = null;
      }
    }, 120);
  };

  const play = async () => {
    if (!ref.current) return;
    try {
      await ref.current.play();
      fadeIn();
      setOn(true);
      localStorage.setItem('vote-music', 'on');
    } catch {
      setOn(false);
    }
  };

  useEffect(() => {
    const start = () => {
      if (localStorage.getItem('vote-music') !== 'off') void play();
    };
    window.addEventListener('pointerdown', start, { once: true });
    return () => {
      window.removeEventListener('pointerdown', start);
      if (fadeRef.current) window.clearInterval(fadeRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <audio ref={ref} loop preload="none" src={AUTUMN} />
      <button
        type="button"
        className={`music-wave${on ? ' on' : ''}`}
        aria-label={on ? 'Mute music' : 'Play music'}
        aria-pressed={on}
        title={on ? 'Mute music' : 'Play music'}
        onClick={(e) => {
          e.stopPropagation();
          if (!ref.current) return;
          if (on) {
            ref.current.pause();
            localStorage.setItem('vote-music', 'off');
            setOn(false);
          } else {
            void play();
          }
        }}
      >
        <span aria-hidden="true"><i /><i /><i /><i /><i /></span>
      </button>
    </>
  );
}
