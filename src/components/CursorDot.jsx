import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/*
 * A small dot that sits on the mouse pointer, with a ring that trails it and
 * swells over anything clickable. Mouse only: touch, pen and reduced-motion
 * users never see it. The native cursor stays, so nothing about pointing changes.
 * Motion values drive it, so moving the mouse never re-renders React.
 */

const CLICKABLE = 'a, button, [role="button"], input, textarea, select, label, summary';
const TRAIL = { stiffness: 380, damping: 32, mass: 0.5 };

export default function CursorDot() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, TRAIL);
  const ringY = useSpring(y, TRAIL);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(fine.matches);
    sync();
    fine.addEventListener('change', sync);
    return () => fine.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled || reduce) return undefined;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setHovering(!!e.target.closest?.(CLICKABLE));
    };
    const hide = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [enabled, reduce, x, y]);

  if (!enabled || reduce) return null;

  const ringSize = pressed ? 22 : hovering ? 46 : 30;

  return (
    // mix-blend-difference keeps both marks visible on the dark and the light sections.
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
      <motion.span
        className="absolute left-0 top-0 rounded-full border border-white"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: ringSize, height: ringSize, opacity: visible ? (hovering ? 1 : 0.6) : 0, backgroundColor: hovering ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0)' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />
      <motion.span
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && !hovering ? 1 : 0, scale: pressed ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
