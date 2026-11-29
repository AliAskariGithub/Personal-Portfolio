'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function parseRgba(colorStr: string): [number, number, number, number] | null {
  const match = colorStr.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(',').map((s) => Number.parseFloat(s.trim()));
  if (parts.length < 3 || Number.isNaN(parts[0])) return null;
  const alpha = parts.length >= 4 && !Number.isNaN(parts[3]) ? parts[3] : 1;
  return [parts[0], parts[1], parts[2], alpha];
}

function detectDarkUnderPoint(x: number, y: number): boolean {
  const elements = document.elementsFromPoint(x, y);
  // Composite semi-transparent overlays down to first opaque background
  let accumOpacity = 0;
  let blendedR = 0;
  let blendedG = 0;
  let blendedB = 0;

  for (let idx = 0; idx < elements.length; idx++) {
    const el = elements[idx];
    if (el.id === 'custom-dot-cursor') continue;
    const style = window.getComputedStyle(el);
    if (style.visibility === 'hidden' || style.opacity === '0') continue;

    // Explicit opt-in attribute check if present on canvas/video layers
    const cursorTheme = el.getAttribute('data-cursor-bg');
    if (cursorTheme === 'dark') {
      const lum = (0.299 * blendedR + 0.587 * blendedG + 0.114 * blendedB);
      if (accumOpacity === 0) return true;
      return lum + (1 - accumOpacity) * 10 < 140;
    }
    if (cursorTheme === 'light') {
      if (accumOpacity === 0) return false;
      const lum = (0.299 * blendedR + 0.587 * blendedG + 0.114 * blendedB);
      return lum + (1 - accumOpacity) * 253 < 140;
    }

    const rgba = parseRgba(style.backgroundColor);
    if (rgba && rgba[3] > 0.03) {
      const [r, g, b, a] = rgba;
      const contrib = (1 - accumOpacity) * a;
      blendedR += r * contrib;
      blendedG += g * contrib;
      blendedB += b * contrib;
      accumOpacity += contrib;

      if (accumOpacity >= 0.96) {
        const lum = 0.299 * blendedR + 0.587 * blendedG + 0.114 * blendedB;
        return lum < 142;
      }
    }
  }

  if (accumOpacity > 0) {
    // Remaining transparent fraction falls back to dark body (#0A0A0A)
    const rem = 1 - accumOpacity;
    const lum = 0.299 * (blendedR + rem * 10) + 0.587 * (blendedG + rem * 10) + 0.114 * (blendedB + rem * 10);
    return lum < 142;
  }

  return true;
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(true);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isHiddenOverWork, setIsHiddenOverWork] = useState(false);

  const lastPosRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const lastSampleTsRef = useRef(0);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  // High-stiffness, low-mass, smoothly damped spring for glassy responsiveness
  const smoothX = useSpring(rawX, { stiffness: 820, damping: 44, mass: 0.15 });
  const smoothY = useSpring(rawY, { stiffness: 820, damping: 44, mass: 0.15 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncEnabled = () => {
      const ok = mq.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('custom-cursor-active', ok);
    };

    syncEnabled();
    mq.addEventListener('change', syncEnabled);

    const evaluateAt = (x: number, y: number, forceSample = false) => {
      const now = performance.now();
      if (!forceSample && now - lastSampleTsRef.current < 36) return;
      lastSampleTsRef.current = now;

      const el = document.elementFromPoint(x, y);
      if (!el) return;

      const workCard = Boolean(el.closest('[data-work-card="true"]'));
      setIsHiddenOverWork(workCard);

      const interactive = Boolean(
        el.closest('a, button, [role="button"], input, textarea, select, label')
      );
      setIsInteractive(interactive);

      setIsDarkBg(detectDarkUnderPoint(x, y));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      evaluateAt(e.clientX, e.clientY);
    };

    const onScroll = () => {
      if (!visibleRef.current) return;
      const { x, y } = lastPosRef.current;
      if (x >= 0 && y >= 0) {
        evaluateAt(x, y, true);
      }
    };

    const onPointerLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      mq.removeEventListener('change', syncEnabled);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const dotScale = isHiddenOverWork || !visible ? 0 : isInteractive ? 1.55 : 1;

  return (
    <motion.div
      id="custom-dot-cursor"
      aria-hidden="true"
      style={{
        left: smoothX,
        top: smoothY,
        x: '-50%',
        y: '-50%',
      }}
      animate={{
        scale: dotScale,
        opacity: isHiddenOverWork || !visible ? 0 : 1,
        backgroundColor: isDarkBg ? '#FFFFFF' : '#0B0B0B',
      }}
      transition={{
        scale: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.14 },
        backgroundColor: { duration: 0.15, ease: 'easeOut' },
      }}
      className="fixed z-[9999] pointer-events-none w-[9px] h-[9px] rounded-full will-change-transform"
    />
  );
}
