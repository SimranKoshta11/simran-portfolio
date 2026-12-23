import { useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profile } from '../data/portfolio';

const ROLES = [
  'Software Developer',
  'Deep Learning Researcher',
  'Full-Stack & Mobile Builder',
  'Competitive Problem Solver',
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function RoleTypewriter() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(() => (prefersReducedMotion ? ROLES[0].length : 0));
  const [deleting, setDeleting] = useState(false);

  const currentRole = ROLES[roleIndex];

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    if (!deleting && charCount < currentRole.length) {
      const t = setTimeout(() => setCharCount((c) => c + 1), 52);
      return () => clearTimeout(t);
    }

    if (!deleting && charCount === currentRole.length) {
      const t = setTimeout(() => setDeleting(true), 1900);
      return () => clearTimeout(t);
    }

    if (deleting && charCount > 0) {
      const t = setTimeout(() => setCharCount((c) => c - 1), 28);
      return () => clearTimeout(t);
    }

    setDeleting(false);
    setRoleIndex((i) => (i + 1) % ROLES.length);
    return undefined;
  }, [charCount, currentRole, deleting, prefersReducedMotion]);

  return (
    <span className="role-typewriter">
      {prefersReducedMotion ? ROLES[0] : currentRole.slice(0, charCount)}
      <span className="type-caret" aria-hidden="true" />
    </span>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const workspaceRotateX = useSpring(0, { stiffness: 120, damping: 22, mass: 0.6 });
  const workspaceRotateY = useSpring(0, { stiffness: 120, damping: 22, mass: 0.6 });

  const handleWorkspacePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    workspaceRotateX.set(-y * 7);
    workspaceRotateY.set(x * 9);
  };

  const resetWorkspacePointer = () => {
    workspaceRotateX.set(0);
    workspaceRotateY.set(0);
  };

  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
        <motion.div className="availability" variants={item}>
          <span className="pulse-dot" /> B.TECH CSE · NIT CALICUT (2023–2027)
        </motion.div>

        <motion.p className="hero-kicker" variants={item}>
          Hi, I&apos;m
        </motion.p>

        <motion.h1 variants={item}>
          {profile.name}
          <span className="accent">.</span>
        </motion.h1>

        <motion.h2 variants={item}>
          <RoleTypewriter />
        </motion.h2>

        <motion.p className="hero-description" variants={item}>
          {profile.tagline}
        </motion.p>

        <motion.div className="hero-actions" variants={item}>
          <motion.a
            className="button button-primary"
            href="#projects"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            View Projects <ArrowUpRight size={17} />
          </motion.a>
          <motion.a
            className="button button-ghost"
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Contact Me <Mail size={16} />
          </motion.a>
          <motion.a
            className="hero-resume-link"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            Resume PDF <ArrowUpRight size={17} />
          </motion.a>
        </motion.div>

        <motion.div className="social-row" variants={item}>
          <motion.a href={profile.github} target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
            <Github size={16} /> GitHub
          </motion.a>
          <motion.a href={profile.linkedin} target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
            <Linkedin size={16} /> LinkedIn
          </motion.a>
          <motion.a href={profile.leetcode} target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
            <Code2 size={16} /> LeetCode
          </motion.a>
          <span className="social-location">{profile.location}</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="hero-workspace"
          style={{
            rotateX: workspaceRotateX,
            rotateY: workspaceRotateY,
            transformStyle: 'preserve-3d',
          }}
          onPointerMove={handleWorkspacePointerMove}
          onPointerLeave={resetWorkspacePointer}
        >
          <div className="workspace-hud" aria-hidden="true">
            <span>DEV ENV / 01</span>
            <span>PORTFOLIO</span>
          </div>

          <div className="workspace-monitor">
            <div className="hero-terminal glass-panel">
              <div className="terminal-top">
                <div className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span>simran@nitc:~</span>
                <Terminal size={14} />
              </div>
              <div className="terminal-body">
                <p className="terminal-cmd">
                  <span className="terminal-green">➜</span> whoami
                </p>
                <h3>{profile.name}</h3>
                <p className="terminal-muted">B.Tech CSE · CGPA 8.56 / 10</p>

                <p className="terminal-cmd">
                  <span className="terminal-green">➜</span> current_focus
                </p>
                <ul>
                  <li>Summer Research Intern @ NITC (3D nnU-Net)</li>
                  <li>Mobile &amp; Full-Stack Systems (Flutter, React)</li>
                  <li>Deep Learning &amp; Computer Vision (PyTorch)</li>
                  <li>Daily DSA Practice on LeetCode</li>
                </ul>

                <p className="terminal-cmd">
                  <span className="terminal-green">➜</span> <span className="cursor">▋</span>
                </p>
              </div>
            </div>
          </div>

          <div className="hero-tech-strip">
            <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}>
              C++ · Python
            </motion.span>
            <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
              PyTorch · 3D nnU-Net
            </motion.span>
            <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}>
              Flutter · React.js
            </motion.span>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        className="scroll-cue"
        href="#about"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={14} /> SCROLL TO EXPLORE
      </motion.a>
    </section>
  );
}
