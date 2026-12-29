'use client';
import React, { useState, useEffect } from 'react';
import { cn } from '@/shared';
import { DABUT } from './dabut';
import { NOCHUL } from './nochul';
import { KIOSK } from './kiosk';
import { SARADO } from './sarado';
const RUNS = [DABUT, NOCHUL, KIOSK, SARADO];
const KEYS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowLeft: -1, ArrowUp: -1 };
export const Stair = () => {
  const [index, select] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    const name = new URLSearchParams(location.search).get('run');
    const target = RUNS.findIndex(({ id }) => id === name);
    if (target >= 0) select(target);
  }, []);
  const choose = (next: number) => {
    select(next);
    setPlay(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
  const stop = (event: React.AnimationEvent) => {
    if (event.animationName === 'across' && (event.target as HTMLElement).classList.contains('end'))
      setPlay(false);
  };
  const { about } = RUNS[index];
  return (
    <React.Fragment>
      <div className="stair pickable">
        <div className="in">
          <p className="small" id="ask">
            무엇을 넣어 볼까요?
          </p>
          <div className="pick" role="tablist" aria-labelledby="ask">
            {RUNS.map(({ id, label, name }, i) => {
              const click = () => choose(i);
              const move = (e: React.KeyboardEvent) => {
                const delta = KEYS[e.key];
                if (!delta) return;
                e.preventDefault();
                const next = (i + delta + RUNS.length) % RUNS.length;
                choose(next);
                document.getElementById('tab-' + RUNS[next].id)?.focus();
              };
              return (
                <button
                  key={id}
                  id={'tab-' + id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  tabIndex={i === index ? 0 : -1}
                  aria-controls={'run-' + id}
                  onClick={click}
                  onKeyDown={move}
                >
                  <b>{label}</b>
                  <span>{name}</span>
                </button>
              );
            })}
          </div>
          <div className="about">{about}</div>
        </div>
        {RUNS.map(({ id, steps }, i) => (
          <div
            key={id}
            className={cn('run', i === index && play && 'play')}
            hidden={i !== index}
            role="tabpanel"
            aria-labelledby={'tab-' + id}
            id={'run-' + id}
            onAnimationEnd={stop}
          >
            {steps}
          </div>
        ))}
      </div>
      <div className="about m">{about}</div>
      <div className="sr-only" aria-live="polite">
        {about}
      </div>
    </React.Fragment>
  );
};
