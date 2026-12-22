import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { hospital } from '../../data.js';
import { asset } from '../utils/asset.js';

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dwh-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          role="status"
          aria-label="Loading Dahegam Women's Hospital"
        >
          {/* Minimal animated double-ring inspired by the official logo's cerulean circle */}
          <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
            <svg
              viewBox="0 0 160 160"
              className="absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                r="74"
                stroke="#E5EFE9"
                strokeWidth="1.5"
                fill="none"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="74"
                stroke="#409FCB"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                cx="80"
                cy="80"
                r="66"
                stroke="#64B1B9"
                strokeWidth="1"
                strokeLinecap="round"
                strokeOpacity="0.65"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <motion.img
              src={asset('images/emblem-mark.png')}
              alt={hospital.name.en}
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-24 w-24 object-contain sm:h-28 sm:w-28"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-6 text-center"
          >
            <p className="font-gu text-lg font-semibold tracking-wide text-[#184A20] sm:text-xl">
              {hospital.name.gu}
            </p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[#526158]">
              {hospital.name.en}
            </p>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 h-px w-24 origin-left bg-gradient-to-r from-[#184A20] via-[#64B1B9] to-[#409FCB]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
