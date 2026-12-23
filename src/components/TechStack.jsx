import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import AnimatedCodeEditor from './AnimatedCodeEditor';
import { skillCategories } from '../data/portfolio';

const categoryIcons = {
  languages: Code2,
  frameworks: Layers,
  core: Cpu,
  tools: Wrench,
};

const categoryDescriptions = {
  languages: 'The languages I use to solve problems and bring ideas to life.',
  frameworks: 'Libraries and platforms behind my apps, research, and ML work.',
  core: 'The computer science concepts that shape how I design reliable systems.',
  tools: 'The everyday tools I use to build, collaborate, and create.',
};

export default function TechStack() {
  const [activeCategoryId, setActiveCategoryId] = useState(skillCategories[0].id);
  const activeCategory = skillCategories.find(({ id }) => id === activeCategoryId);
  const ActiveIcon = categoryIcons[activeCategory.id];

  return (
    <section className="section-wrap section" id="stack">
      <SectionHeading
        title="Tech Stack & Logic"
        description="Core languages, frameworks, and computer science foundations from my coursework, research, and engineering projects."
      />

      <div className="skill-explorer">
        <div className="skill-category-list" role="group" aria-label="Skill categories">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[category.id];
            return (
              <motion.button
                type="button"
                className={`skill-category-button${category.id === activeCategoryId ? ' active' : ''}`}
                key={category.id}
                aria-pressed={category.id === activeCategoryId}
                onClick={() => setActiveCategoryId(category.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="skill-category-index">0{i + 1}</span>
                <Icon className="skill-category-icon" size={17} aria-hidden="true" />
                <span className="skill-category-title">{category.title}</span>
                <span className="skill-category-count">{category.items.length}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div className="skill-stage glass-panel" layout aria-live="polite">
          <div className="skill-stage-heading">
            <div>
              <span className="skill-stage-kicker">EXPLORE BY CATEGORY</span>
              <h3>
                <ActiveIcon size={20} aria-hidden="true" />
                {activeCategory.title}
              </h3>
              <p>{categoryDescriptions[activeCategory.id]}</p>
            </div>
            <span className="skill-stage-total">
              {String(activeCategory.items.length).padStart(2, '0')}
              <small>SKILLS</small>
            </span>
          </div>

          <motion.div
            className="skill-item-grid"
            key={activeCategory.id}
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.045 } },
            }}
          >
            {activeCategory.items.map((item) => (
              <motion.span
                className="skill-item"
                key={item}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -3, scale: 1.025 }}
              >
                <span className="skill-item-dot" aria-hidden="true" />
                {item}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="editor-showcase"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ delay: 0.1, duration: 0.45 }}
      >
        <AnimatedCodeEditor />
      </motion.div>
    </section>
  );
}
