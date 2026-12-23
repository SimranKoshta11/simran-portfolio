import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolio';

function NavigationVisual() {
  return (
    <svg viewBox="0 0 320 140" className="proj-svg" aria-hidden="true">
      <rect x="20" y="18" width="90" height="44" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.18)" />
      <rect x="20" y="76" width="90" height="46" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.18)" />
      <rect x="200" y="18" width="100" height="104" rx="6" fill="rgba(110,231,183,0.04)" stroke="rgba(110,231,183,0.22)" />
      <line x1="200" y1="54" x2="300" y2="54" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 3" />
      <line x1="200" y1="88" x2="300" y2="88" stroke="rgba(148,163,184,0.14)" strokeDasharray="3 3" />

      <text x="32" y="44" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">OUTDOOR GPS</text>
      <text x="32" y="103" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">MAIN BLOCK</text>
      <text x="214" y="40" fill="#a7f3d0" fontSize="9" fontFamily="JetBrains Mono, monospace">CSE CABINS</text>
      <text x="214" y="75" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">LABS · HALLS</text>

      <path
        d="M 54 62 L 54 72 L 155 72 L 155 104 L 246 104"
        fill="none"
        stroke="rgba(110,231,183,0.22)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        d="M 54 62 L 54 72 L 155 72 L 155 104 L 246 104"
        fill="none"
        stroke="#6ee7b7"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 6"
        animate={{ strokeDashoffset: [28, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />

      <motion.circle
        cx="54"
        cy="62"
        r="5"
        fill="#6ee7b7"
        animate={{ scale: [1, 1.28, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <circle cx="155" cy="72" r="4" fill="#0d131d" stroke="#6ee7b7" strokeWidth="2" />
      <motion.circle
        cx="246"
        cy="104"
        r="5.5"
        fill="#a7f3d0"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />
    </svg>
  );
}

function VisionVisual() {
  return (
    <svg viewBox="0 0 320 140" className="proj-svg" aria-hidden="true">
      {/* Bounding box around stylized traffic sign */}
      <rect x="34" y="24" width="84" height="84" rx="8" fill="rgba(110,231,183,0.04)" stroke="rgba(110,231,183,0.35)" strokeDasharray="6 4" />
      <polygon points="76,38 104,92 48,92" fill="rgba(110,231,183,0.12)" stroke="#6ee7b7" strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="76" y1="56" x2="76" y2="74" stroke="#f1f5f9" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="76" cy="82" r="1.8" fill="#f1f5f9" />

      {/* Animated scan line */}
      <motion.g
        animate={{ y: [0, 70, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <line
          x1="36"
          x2="116"
          y1="32"
          y2="32"
          stroke="#a7f3d0"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />
      </motion.g>

      {/* CNN feature flow */}
      <path d="M 126 66 L 150 66" stroke="rgba(148,163,184,0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
      <rect x="156" y="34" width="16" height="64" rx="3" fill="rgba(110,231,183,0.16)" stroke="rgba(110,231,183,0.45)" />
      <rect x="180" y="42" width="14" height="48" rx="3" fill="rgba(110,231,183,0.12)" stroke="rgba(110,231,183,0.35)" />
      <rect x="202" y="50" width="12" height="32" rx="3" fill="rgba(110,231,183,0.08)" stroke="rgba(110,231,183,0.28)" />
      <path d="M 222 66 L 240 66" stroke="rgba(148,163,184,0.4)" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Prediction pill */}
      <rect x="244" y="44" width="58" height="44" rx="7" fill="rgba(11,17,26,0.9)" stroke="rgba(110,231,183,0.35)" />
      <text x="273" y="63" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">98.86%</text>
      <text x="273" y="78" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">43 CLASSES</text>
    </svg>
  );
}

function InterviewVisual() {
  return (
    <div className="proj-ui-scene" aria-hidden="true">
      <div className="proj-ui-bar">
        <span className="proj-ui-search">Search problems...</span>
        <div className="proj-ui-filters">
          <span className="easy">Easy</span>
          <span className="med">Med</span>
          <span className="hard">Hard</span>
        </div>
      </div>
      <div className="proj-ui-rows">
        <div className="proj-ui-row">
          <i className="dot green" />
          <span className="row-title">Two Sum · Array</span>
          <span className="row-tag">Easy</span>
        </div>
        <div className="proj-ui-row">
          <i className="dot amber" />
          <span className="row-title">LRU Cache · Design</span>
          <span className="row-tag">Med</span>
        </div>
        <div className="proj-ui-row">
          <i className="dot green" />
          <span className="row-title">Course Schedule · Graph</span>
          <span className="row-tag">Med</span>
        </div>
      </div>
    </div>
  );
}

function ProjectArtwork({ type, category }) {
  return (
    <div className="project-art">
      <div className="art-grid" />
      <div className="project-art-stage">
        {type === 'navigation' && <NavigationVisual />}
        {type === 'vision' && <VisionVisual />}
        {type === 'interview' && <InterviewVisual />}
      </div>
      <span className="art-category-badge">{category}</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section-wrap section" id="projects">
      <SectionHeading
        title="Selected Projects"
        description="Engineering and research projects from my resume—focused on real problems, clean architecture, and measurable outcomes."
      />

      <div className="projects-grid">
        {projects.map((project, i) => (
          <motion.article
            className="project-card glass-panel"
            key={project.number}
            style={{ transformPerspective: 1100, transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            whileHover={{
              y: -6,
              rotateX: 1.2,
              rotateY: i % 2 === 0 ? -1.3 : 1.3,
              scale: 1.005,
            }}
          >
            <div className="project-top">
              <span className="project-number">/{project.number}</span>
              <span className="project-year">{project.date}</span>
            </div>

            <ProjectArtwork type={project.visualType} category={project.category} />

            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-problem">
                <strong>Problem:</strong> {project.problem}
              </p>
              <p className="project-contribution">
                <strong>Contribution:</strong> {project.contribution}
              </p>
              <div className="project-tags">
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                className="project-link"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} /> View on GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
