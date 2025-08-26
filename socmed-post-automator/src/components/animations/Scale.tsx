import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScaleProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
}

export function Scale({ children, delay = 0, duration = 0.3 }: ScaleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
