import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Split-flap / clock-style rolling animation.
 *
 * Old letter slides DOWN out of view, new letter rolls in from the TOP.
 * Uses translateY (not rotateX) so bg-clip-text gradients are not broken.
 * overflow:hidden on the container crops the movement to the letter slot.
 */

const AnimatedLogo = () => {
  const [showR, setShowR] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowR(true), 1000);
    const iv = setInterval(() => setShowR((p) => !p), 3200);
    return () => {
      clearTimeout(t1);
      clearInterval(iv);
    };
  }, []);

  const currentLetter = showR ? 'r' : 'y';

  return (
    <span
      className="font-display text-2xl font-bold select-none inline-flex items-center"
      aria-label="Mr.Dr."
    >
      {/* Static "M" */}
      <span style={{ color: '#1d4ed8' }}>M</span>

      {/* Flip slot */}
      <span
        style={{
          display: 'inline-block',
          position: 'relative',
          width: '0.62em',
          height: '1.2em',
          overflow: 'hidden',
          verticalAlign: 'top',
        }}
      >
        <AnimatePresence initial={false}>
          <motion.span
            key={currentLetter}
            initial={{ y: '-110%' }}
            animate={{ y: '0%' }}
            exit={{ y: '110%' }}
            transition={{
              duration: 0.45,
              ease: [0.45, 0, 0.15, 1],
            }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#2563eb',
            }}
          >
            {currentLetter}
          </motion.span>
        </AnimatePresence>
      </span>

      {/* Static ".Dr." */}
      <span style={{ color: '#3b82f6' }}>.Dr.</span>
    </span>
  );
};

export default AnimatedLogo;
