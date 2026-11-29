'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const WORDS = [
  { text: 'Meet', bold: false },
  { text: 'the', bold: false },
  { text: 'Mastermind', bold: true },
] as const;

// 3 staggered background card layers matching StaggeredMenu's kinetic palette cascade
const PRELOAD_LAYERS = ['#FDFDFD', '#FF492D', '#141414'] as const;

export default function Preloader() {
  const [done, setDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const introLayersRef = useRef<(HTMLDivElement | null)[]>([]);
  const exitLayersRef = useRef<(HTMLDivElement | null)[]>([]);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const centerIndicatorRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    const introLayers = introLayersRef.current.filter(Boolean) as HTMLDivElement[];
    const exitLayers = exitLayersRef.current.filter(Boolean) as HTMLDivElement[];
    const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
    const dot = dotRef.current;
    const eyebrow = eyebrowRef.current;

    if (!root || !backdrop || !letters.length) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) {
      setDone(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      // Prepare initial states
      gsap.set(introLayers, { xPercent: 100 });
      gsap.set(exitLayers, { yPercent: 105 });
      gsap.set(letters, { yPercent: 125, rotate: 8, opacity: 0 });
      if (dot) gsap.set(dot, { scale: 0, opacity: 0 });
      if (eyebrow) gsap.set(eyebrow, { y: 14, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          setDone(true);
        },
      });

      // 1. Three-card horizontal stagger sweep (mirroring StaggeredMenu open layers)
      tl.to(
        introLayers,
        {
          xPercent: -105,
          duration: 0.9,
          stagger: 0.085,
          ease: 'power4.inOut',
        },
        0.04
      );

      // 2. Micro-eyebrow fades cleanly into bottom-left stage
      if (eyebrow) {
        tl.to(
          eyebrow,
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
          0.38
        );
      }

      // 3. Per-letter rising kinetic reveal for "Meet the Mastermind"
      tl.to(
        letters,
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.036,
          ease: 'power4.out',
        },
        0.46
      );

      // 4. Orange dot pops cleanly at end of wordmark
      if (dot) {
        tl.to(
          dot,
          { scale: 1, opacity: 1, duration: 0.48, ease: 'back.out(2.2)' },
          1.18
        );
      }

      // Fade subtle orbital ring
      if (centerIndicatorRef.current) {
        tl.to(
          centerIndicatorRef.current,
          { opacity: 0, scale: 0.6, duration: 0.3, ease: 'power2.in' },
          1.78
        );
      }

      // Hold momentarily so viewer reads the full assembled phrase, then start 3-card exit cascade
      tl.to(
        [...letters, dot, eyebrow].filter(Boolean),
        {
          yPercent: -65,
          opacity: 0,
          duration: 0.38,
          stagger: 0.014,
          ease: 'power3.in',
        },
        2.0
      );

      // 5. Release scroll as 3 colored exit cards + main obsidian backdrop sweep upward
      tl.call(
        () => {
          document.body.style.overflow = prevOverflow;
          if (rootRef.current) rootRef.current.style.pointerEvents = 'none';
        },
        [],
        2.18
      );

      tl.to(
        exitLayers,
        {
          yPercent: -105,
          duration: 0.85,
          stagger: 0.075,
          ease: 'power4.inOut',
        },
        2.12
      );

      tl.to(
        backdrop,
        {
          yPercent: -105,
          duration: 0.82,
          ease: 'power4.inOut',
        },
        2.28
      );
    }, root);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (done) return null;

  let letterCounter = 0;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] select-none overflow-hidden pointer-events-auto"
    >
      {/* Main Atmospheric Obsidian Panel with Orange Corner Highlights */}
      <div
        ref={backdropRef}
        className="relative w-full h-full will-change-transform overflow-hidden"
        style={{
          backgroundColor: '#050505',
          backgroundImage: [
            'radial-gradient(48% 54% at 4% 6%, rgba(255, 73, 45, 0.92) 0%, rgba(255, 107, 82, 0.36) 38%, transparent 72%)',
            'radial-gradient(50% 48% at 96% 96%, rgba(255, 73, 45, 0.94) 0%, rgba(255, 92, 58, 0.34) 40%, transparent 74%)',
            'radial-gradient(42% 42% at 4% 96%, rgba(255, 73, 45, 0.72) 0%, rgba(214, 48, 22, 0.24) 38%, transparent 72%)',
            'radial-gradient(75% 75% at 52% 48%, #0E0E0E 0%, #070707 52%, #000000 100%)',
          ].join(', '),
        }}
      >
        {/* Subtle Center Concentric Ring */}
        <div
          ref={centerIndicatorRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
        >
          <span className="w-2.5 h-2.5 rounded-full border border-white/75 animate-pulse" />
        </div>

        {/* Bottom-Left Per-Letter Staggered Phrase ("Meet the Mastermind ●") */}
        <div className="absolute bottom-[5.5vh] left-[4.5vw] right-[4.5vw]">
          <div
            ref={eyebrowRef}
            className="mb-2.5 flex items-center gap-2 font-label text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF492D]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
            <span>Ali Askari — Portfolio</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-[0.24em] gap-y-1 font-display tracking-[-0.03em] leading-[1.06] text-[clamp(28px,6vw,84px)] text-white">
            {WORDS.map((word) => (
              <span
                key={word.text}
                className={`inline-flex items-baseline ${
                  word.bold ? 'font-bold text-white' : 'font-medium text-white/85'
                }`}
              >
                {Array.from(word.text).map((ch, idx) => {
                  const refIdx = letterCounter++;
                  return (
                    <span
                      key={`${word.text}-${idx}`}
                      className="inline-block overflow-hidden pt-[0.06em] pb-[0.14em] -mt-[0.06em] -mb-[0.14em] px-[0.025em] -mx-[0.025em]"
                    >
                      <span
                        ref={(el) => {
                          letterRefs.current[refIdx] = el;
                        }}
                        className="inline-block will-change-transform [transform-origin:50%_100%]"
                      >
                        {ch}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
            <span
              ref={dotRef}
              aria-hidden="true"
              className="inline-block w-[0.18em] h-[0.18em] rounded-full bg-[#FF492D] -ml-[0.06em] will-change-transform"
            />
          </div>
        </div>
      </div>

      {/* 3 Staggered Palette Curtain Cards — Entrance Sweep */}
      {PRELOAD_LAYERS.map((bg, idx) => (
        <div
          key={`intro-${bg}`}
          ref={(el) => {
            introLayersRef.current[idx] = el;
          }}
          className="fixed inset-0 will-change-transform pointer-events-none"
          style={{ background: bg, zIndex: 205 + idx }}
        />
      ))}

      {/* 3 Staggered Palette Curtain Cards — Exit Trail Sweeping Up Over Hero */}
      {PRELOAD_LAYERS.map((bg, idx) => (
        <div
          key={`exit-${bg}`}
          ref={(el) => {
            exitLayersRef.current[idx] = el;
          }}
          className="fixed inset-0 will-change-transform pointer-events-none"
          style={{ background: bg, zIndex: 210 + idx }}
        />
      ))}
    </div>
  );
}
