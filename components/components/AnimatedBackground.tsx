'use client';

import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  const particles = Array.from({ length: 25 });

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient background */}
      <div className="className="absolute w-2 h-2 rounded-full bg-cyan-300/40"" />

      {/* Floating particles */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-cyan-300/40"
          initial={{
            x: Math.random() * 1200,
            y: Math.random() * 900,
          }}
          animate={{
            y: [null, -200, 900],
            x: [null, Math.random() * 1200],
          }}
          transition={{
            duration: 12 + Math.random() * 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}