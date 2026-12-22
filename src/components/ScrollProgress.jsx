import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="no-print fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#184A20] via-[#64B1B9] to-[#409FCB]"
    />
  );
}
