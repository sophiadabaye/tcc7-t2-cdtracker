'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';

const heroImages = [
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1600&q=80',
];

function seededRandom(seed: number) {
  return ((seed * 9301 + 49297) % 233280) / 233280;
}

export default function AnimatedBackground() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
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

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImageIndex((currentIndex) => (currentIndex + 1) % heroImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-slate-950" />

      {heroImages.map((image, index) => {
        const isActive = index === activeImageIndex;

        return (
          <Image
            key={image}
            src={image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className={`absolute inset-0 object-cover transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-50' : 'opacity-0'
            }`}
          />
        );
      })}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-slate-950/90" />

      {particles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full bg-cyan-300/40"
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