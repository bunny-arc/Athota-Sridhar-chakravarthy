import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface Reveal3DProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal3D({ children, delay = 0, className = '' }: Reveal3DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, rotateX: 4 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
