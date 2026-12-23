import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { aboutContent } from '../data/portfolio';

export default function About() {
  return (
    <section className="section-wrap section" id="about">
      <SectionHeading
        title="About Me"
        description="Computer Science undergraduate at NIT Calicut combining research depth with practical software engineering."
      />

      <motion.div
        className="about-full glass-panel"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="about-composite-layout">
          <div className="about-portrait">
            <img
              className="about-portrait-image"
              src="/about-portrait.png"
              alt="Portrait of a woman drawn with at signs"
            />
          </div>
          <div className="about-copy">
            <span className="panel-label">THE SHORT VERSION</span>
            <p className="about-lead">{aboutContent.lead}</p>
            <div className="about-body">
              {aboutContent.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
            <div className="about-metadata" aria-label="Profile highlights">
              {aboutContent.highlights.map(({ label, value }) => (
                <div className="about-metadata-item" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
