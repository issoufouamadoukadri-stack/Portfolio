import { motion } from 'framer-motion';

export default function SectionTitle({ tag, title, subtitle, align = 'center' }) {
  const alignClasses =
    align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${alignClasses} mb-12`}
    >
      <span
        className="font-accent inline-block rounded-full px-4 py-1.5 font-semibold uppercase tracking-[2.5px] mb-4"
        style={{
          fontSize: 'clamp(0.74rem, 1.4vw, 0.86rem)',
          backgroundColor: 'var(--tag-bg)',
          color: 'var(--primary)',
          border: '1.5px solid var(--primary)',
        }}
      >
        {tag}
      </span>

      <h2
        className="font-display font-bold tracking-[-0.02em]"
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.35rem)',
          lineHeight: 1.12,
          color: 'var(--dark)',
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            align === 'left' ? 'max-w-xl' : 'max-w-2xl'
          }`}
          style={{ color: 'var(--gray)' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
