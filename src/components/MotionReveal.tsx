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
  direction = 'up',
  className = '',
  distance = 22,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const safeDistance = Math.min(Math.max(distance, 0), 24);

  const getInitialProps = () => {
    switch (direction) {
      case 'down':
        return { opacity: 0, y: -safeDistance, x: 0 };
      case 'left':
        return { opacity: 0, x: -safeDistance, y: 0 };
      case 'right':
        return { opacity: 0, x: safeDistance, y: 0 };
      case 'none':
        return { opacity: 0, x: 0, y: 0 };
      case 'up':
      default:
        return { opacity: 0, y: safeDistance, x: 0 };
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
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
