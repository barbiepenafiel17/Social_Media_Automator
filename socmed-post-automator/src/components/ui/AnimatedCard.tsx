import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function AnimatedCard({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="rounded-2xl bg-white/70 backdrop-blur shadow-lg border border-white/40"
    >
      {children}
    </motion.div>
  );
}
