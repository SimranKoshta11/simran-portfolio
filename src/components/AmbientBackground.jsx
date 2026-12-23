import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const onMove = (e) => {
      mouseX.set(e.clientX - 240);
      mouseY.set(e.clientY - 240);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <div className="ambient-layer" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-orb orb-a" />
      <div className="ambient-orb orb-b" />
      <div className="ambient-noise" />
      {!prefersReducedMotion && (
        <motion.div
          className="cursor-spotlight"
          style={{ x: smoothX, y: smoothY }}
        />
      )}
    </div>
  );
}
