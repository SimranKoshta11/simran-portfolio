import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { profile } from '../data/portfolio';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      const updateVisibility = () => setShowBackToTop(window.scrollY > 480);
      updateVisibility();
      window.addEventListener('scroll', updateVisibility, { passive: true });
      return () => window.removeEventListener('scroll', updateVisibility);
    }

    const observer = new IntersectionObserver(([entry]) => {
      setShowBackToTop(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrap">
      <div className="footer-glow" aria-hidden="true" />
      <div className="footer section-wrap">
        <div className="footer-identity">
          <a className="footer-brand" href="#home" aria-label="Simran Koshta Home">
            <BrandLogo size={32} />
            <div>
              <strong>{profile.name}</strong>
              <span>Computer Science &amp; Engineering · NIT Calicut</span>
            </div>
          </a>
        </div>

        <div className="footer-right">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
            <Github size={17} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" title="LeetCode">
            <Code2 size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
            <Mail size={17} />
          </a>
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} {profile.name}. Crafted with curiosity, built with code.
        </div>
      </div>
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            className="back-to-top back-to-top-floating"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
