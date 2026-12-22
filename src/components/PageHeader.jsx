import { motion } from 'framer-motion';
import { LotusDivider, SubtleMandalaRing } from './IndianMotifs.jsx';

export function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden border-b border-[#E3EAE5] bg-gradient-to-b from-[#F5F9F6] via-white to-white pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div
        className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 opacity-80 sm:h-96 sm:w-96"
        aria-hidden="true"
      >
        <SubtleMandalaRing className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-jaali opacity-45" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-xs font-semibold uppercase tracking-[0.24em] text-[#3E8E97]"
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#142018] sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.16 }}
        >
          <LotusDivider className="my-6" />
        </motion.div>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mx-auto max-w-2xl text-base leading-relaxed text-[#526158] sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
