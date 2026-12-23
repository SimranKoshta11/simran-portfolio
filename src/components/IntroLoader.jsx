import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import BrandLogo from './BrandLogo';

export default function IntroLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('sk_intro_seen');
  });

  useEffect(() => {
    if (!visible) return undefined;
    if (prefersReducedMotion) {
      sessionStorage.setItem('sk_intro_seen', '1');
      setVisible(false);
      return undefined;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem('sk_intro_seen', '1');
      setVisible(false);
    }, 1150);

    return () => clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="intro-loader-inner">
            <BrandLogo size={64} animated />
            <div className="intro-progress-track">
              <motion.div
                className="intro-progress-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="intro-label">SIMRAN KOSHTA · PORTFOLIO</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
