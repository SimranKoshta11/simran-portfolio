import { motion, useReducedMotion } from 'framer-motion';
import { BriefcaseBusiness, GraduationCap, Layers, Palette } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { education, experience } from '../data/portfolio';

const expIcons = [BriefcaseBusiness, Layers, Palette];

export default function Journey() {
  const prefersReducedMotion = useReducedMotion();
  const lineInitial = prefersReducedMotion ? false : { scaleY: 0 };
  const lineTransition = { duration: prefersReducedMotion ? 0 : 0.9, ease: 'easeOut' };

  return (
    <section className="section-wrap section" id="journey">
      <SectionHeading
        title="Education & Work Experience"
        description="A chronological look at my education, research internship, and campus engineering & design roles."
      />

      <div className="vertical-journey">
        <div className="journey-group">
          <div className="journey-group-header">
            <span className="panel-label">EDUCATION</span>
          </div>

          <div className="timeline">
            <motion.div
              className="timeline-line"
              aria-hidden="true"
              initial={lineInitial}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={lineTransition}
            />
            {education.map((edu, i) => (
              <motion.div
                className={`timeline-item ${i % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right'}`}
                key={edu.degree}
                style={{ transformPerspective: 1100, transformStyle: 'preserve-3d' }}
                initial={prefersReducedMotion ? false : {
                  opacity: 0,
                  x: i % 2 === 0 ? -28 : 28,
                  y: 24,
                  z: -36,
                  rotateX: 8,
                  rotateY: i % 2 === 0 ? -9 : 9,
                }}
                whileInView={{ opacity: 1, x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : i * 0.1,
                  duration: prefersReducedMotion ? 0 : 0.72,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : {
                  y: -5,
                  rotateX: 1.2,
                  rotateY: i % 2 === 0 ? -1 : 1,
                  transition: { duration: 0.2 },
                }}
              >
                <motion.div
                  className="timeline-marker"
                  initial={prefersReducedMotion ? false : { scale: 0.72, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : i * 0.08 + 0.08,
                    duration: prefersReducedMotion ? 0 : 0.35,
                    ease: 'easeOut',
                  }}
                >
                  <GraduationCap size={15} />
                </motion.div>
                <div className="timeline-card glass-panel">
                  <div className="timeline-head">
                    <div>
                      <h3>{edu.degree}</h3>
                      <h4>{edu.institution}</h4>
                    </div>
                    <div className="timeline-right">
                      <span className="timeline-period">{edu.period}</span>
                      <span className="edu-score">{edu.score}</span>
                    </div>
                  </div>
                  <p className="timeline-desc">{edu.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="journey-group">
          <div className="journey-group-header">
            <span className="panel-label">WORK EXPERIENCE</span>
          </div>

          <div className="timeline">
            <motion.div
              className="timeline-line"
              aria-hidden="true"
              initial={lineInitial}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={lineTransition}
            />
            {experience.map((item, i) => {
              const Icon = expIcons[i] || BriefcaseBusiness;
              return (
                <motion.div
                  className={`timeline-item ${i % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right'}`}
                  key={`${item.role}-${item.organization}`}
                  style={{ transformPerspective: 1100, transformStyle: 'preserve-3d' }}
                  initial={prefersReducedMotion ? false : {
                    opacity: 0,
                    x: i % 2 === 0 ? -28 : 28,
                    y: 24,
                    z: -36,
                    rotateX: 8,
                    rotateY: i % 2 === 0 ? -9 : 9,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : i * 0.1,
                    duration: prefersReducedMotion ? 0 : 0.72,
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : {
                    y: -5,
                    rotateX: 1.2,
                    rotateY: i % 2 === 0 ? -1 : 1,
                    transition: { duration: 0.2 },
                  }}
                >
                  <motion.div
                    className="timeline-marker"
                    initial={prefersReducedMotion ? false : { scale: 0.72, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : i * 0.08 + 0.08,
                      duration: prefersReducedMotion ? 0 : 0.35,
                      ease: 'easeOut',
                    }}
                  >
                    <Icon size={15} />
                  </motion.div>
                  <div className="timeline-card glass-panel">
                    <div className="timeline-head">
                      <div>
                        <h3>{item.role}</h3>
                        <h4>{item.organization}</h4>
                      </div>
                      <div className="timeline-right">
                        <span className="timeline-period">{item.period}</span>
                        <span className="timeline-type">{item.type}</span>
                      </div>
                    </div>

                    <ul className="timeline-points">
                      {item.points.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>

                    <div className="project-tags">
                      {item.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
