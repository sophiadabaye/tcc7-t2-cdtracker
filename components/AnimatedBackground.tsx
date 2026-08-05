'use client';

import Image from 'next/image';

const heroImages = [
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1600&q=80',
];

export default function AnimatedBackground() {
  const background = heroImages[0];

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Image
        src={background}
        alt="background"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 object-cover opacity-50"
      />

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-slate-950/90" />
    </div>
  );
}