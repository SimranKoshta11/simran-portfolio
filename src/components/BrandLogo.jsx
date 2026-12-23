import { motion } from 'framer-motion';

export default function BrandLogo({ size = 34, animated = false }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className="brand-svg"
      whileHover={{ scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" rx="13" fill="#0B111A" />
      <motion.rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="13"
        stroke="#6EE7B7"
        strokeOpacity="0.4"
        strokeWidth="1.8"
        initial={animated ? { pathLength: 0 } : false}
        animate={animated ? { pathLength: 1 } : false}
        transition={{ duration: 0.65, ease: 'easeInOut' }}
      />
      <motion.path
        d="M29 18H19C16.7909 18 15 19.7909 15 22V27C15 29.2091 16.7909 31 19 31H26C28.2091 31 30 32.7909 30 35V42C30 44.2091 28.2091 46 26 46H15"
        stroke="#F1F5F9"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0 } : false}
        animate={animated ? { pathLength: 1 } : false}
        transition={{ duration: 0.55, delay: 0.1, ease: 'easeInOut' }}
      />
      <motion.path
        d="M36 18V46"
        stroke="#6EE7B7"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0 } : false}
        animate={animated ? { pathLength: 1 } : false}
        transition={{ duration: 0.4, delay: 0.25, ease: 'easeInOut' }}
      />
      <motion.path
        d="M49 18L37 32L49 46"
        stroke="#6EE7B7"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0 } : false}
        animate={animated ? { pathLength: 1 } : false}
        transition={{ duration: 0.45, delay: 0.35, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}
