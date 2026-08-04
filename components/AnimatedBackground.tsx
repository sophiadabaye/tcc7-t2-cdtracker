'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

function seededRandom(seed: number) {
  return ((seed * 9301 + 49297) % 233280) / 233280;
}

export default function AnimatedBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 25 }, (_, index) => {
        const seed = index + 1;
        return {
          initialX: seededRandom(seed) * 1200,
          initialY: seededRandom(seed + 10) * 900,
          targetX: seededRandom(seed + 20) * 1200,
          duration: 12 + seededRandom(seed + 30) * 8,
        };
      }),
    []
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute w-2 h-2 rounded-full bg-cyan-300/40" />

      {/* Floating particles */}
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-cyan-300/40"
          initial={{
            x: particle.initialX,
            y: particle.initialY,
          }}
          animate={{
            y: [null, -200, 900],
            x: [null, particle.targetX],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}