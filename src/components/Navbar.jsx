import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { profile } from '../data/portfolio';

const links = [
  ['About', '#about'],
  ['Skills', '#stack'],
  ['Projects', '#projects'],
  ['LeetCode', '#coding'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'stack', 'projects', 'coding', 'journey', 'contact'];
    let frame = null;

    const updateActive = () => {
      const headerBottom = document.querySelector('.navbar-wrap')?.getBoundingClientRect().bottom || 0;
      let current = '#home';

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= headerBottom + 24) {
          current = `#${id}`;
        }
      });

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = '#contact';
      }

      setActive(current);
    };

    const scheduleUpdate = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <div className="navbar">
        <a className="brand" href="#home" onClick={() => setActive('#home')}>
          <BrandLogo size={32} />
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={active === href ? 'active' : ''}
              onClick={() => setActive(href)}
            >
              {label}
              {active === href && (
                <motion.span
                  layoutId="nav-indicator"
                  className="nav-indicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setActive('#contact')}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.nav
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {links.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className={active === href ? 'active' : ''}
                  onClick={() => {
                    setActive(href);
                    setOpen(false);
                  }}
                >
                  {label}
                </a>
              ))}
              <a
                className="nav-cta"
                href="#contact"
                onClick={() => {
                  setActive('#contact');
                  setOpen(false);
                }}
              >
                Let&apos;s talk <ArrowUpRight size={15} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
