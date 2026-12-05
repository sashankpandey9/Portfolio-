import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl mb-12 ${alignment}`}
    >
      <div
        className={`inline-flex items-center gap-2 mb-3 font-mono text-xs uppercase tracking-[0.18em] text-indigo-400 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-5 bg-indigo-500/70" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
