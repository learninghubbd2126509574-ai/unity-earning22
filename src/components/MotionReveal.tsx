import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  distance?: number;
}

export const MotionReveal: React.FC<MotionRevealProps> = ({
  children,
  delay = 0,
  direction = 'left',
  className = '',
  distance = 30,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const getInitialProps = () => {
    switch (direction) {
      case 'up': return { opacity: 0, y: distance, x: 0 };
      case 'down': return { opacity: 0, y: -distance, x: 0 };
      case 'left': return { opacity: 0, x: -distance, y: 0 };
      case 'right': return { opacity: 0, x: distance, y: 0 };
      case 'none': return { opacity: 0, x: 0, y: 0 };
      default: return { opacity: 0, x: -distance, y: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitialProps()}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
