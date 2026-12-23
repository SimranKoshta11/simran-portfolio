import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import InteractiveGlobe from './InteractiveGlobe';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(null);

  const copyEmail = async (email, key) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const openEmailComposer = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href =
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section-wrap section contact-section" id="contact">
      <SectionHeading
        title="Get In Touch"
        description="Open to software engineering opportunities, research collaborations, and thoughtful technical conversations."
      />

      <div className="contact-showcase">
        <div className="contact-form-column">
          <motion.form
            className="contact-form-card glass-panel"
            onSubmit={openEmailComposer}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-terminal-head" aria-hidden="true">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>simran@portfolio</span>
              <span className="contact-terminal-status">MAILTO</span>
            </div>
            <p className="contact-terminal-command">
              <span className="terminal-green">➜</span> compose_message
            </p>

            <label className="contact-form-field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </label>

            <label className="contact-form-field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="your@email.com"
                required
              />
            </label>

            <label className="contact-form-field">
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                placeholder="Your message..."
                required
              />
            </label>

            <button type="submit" className="contact-submit">
              <Send size={16} /> Send Message
            </button>
          </motion.form>

          <motion.div
            className="contact-links-panel"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08, duration: 0.45 }}
          >
            <div className="contact-find-me">
              <span className="panel-label">FIND ME ON</span>
              <div className="contact-socials">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={profile.leetcode} target="_blank" rel="noreferrer">
                  <Code2 size={16} /> LeetCode
                </a>
              </div>
            </div>

            <div className="contact-email-shortcuts" aria-label="Direct email addresses">
              {[
                ['personal', 'PERSONAL EMAIL', profile.email],
                ['institute', 'INSTITUTE EMAIL', profile.instituteEmail],
              ].map(([key, label, email]) => (
                <div className="contact-email-shortcut" key={key}>
                  <a href={`mailto:${email}`} title={email}>
                    <span>{label}</span>
                    <strong><Mail size={13} /> {email} <ArrowUpRight size={12} /></strong>
                  </a>
                  <button
                    type="button"
                    className="contact-email-copy"
                    onClick={() => copyEmail(email, key)}
                    aria-label={`Copy ${label.toLowerCase()}`}
                    title={copied === key ? 'Copied' : 'Copy email'}
                  >
                    {copied === key ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="contact-globe-panel"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.12, duration: 0.55 }}
        >
          <InteractiveGlobe />
          <p className="contact-globe-caption">Somewhere in the universe...</p>
        </motion.div>
      </div>
    </section>
  );
}
