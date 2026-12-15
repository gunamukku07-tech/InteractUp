import React, { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

export const AmbientMotionField: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 20 });

  const layer1X = useTransform(smoothX, [-1, 1], [-30, 30]);
  const layer1Y = useTransform(smoothY, [-1, 1], [-24, 24]);
  const layer2X = useTransform(smoothX, [-1, 1], [26, -26]);
  const layer2Y = useTransform(smoothY, [-1, 1], [22, -22]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion, pointerX, pointerY]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Drifting Soft Gradient Orbs with Pointer Parallax */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.55, 0.8, 0.55],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(244,198,172,0.34),transparent_68%)]"
      />

      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        animate={{
          scale: [1.04, 0.96, 1.04],
          opacity: [0.5, 0.75, 0.5],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[6%] top-[14%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(243,185,208,0.28),transparent_70%)]"
      />

      <motion.div
        style={{ x: layer1X, y: layer2Y }}
        animate={{
          scale: [1, 1.06, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-[35%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(187,217,255,0.28),transparent_70%)]"
      />

      {/* Floating Abstract Glass Shapes */}
      <motion.div
        style={{ x: layer2X, y: layer1Y }}
        animate={{ y: [0, -22, 0], rotate: [10, 32, 10], scale: [1, 1.08, 1] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[9%] top-[22%] hidden h-16 w-16 rounded-2xl border border-white/85 bg-gradient-to-br from-[#F4C6AC]/35 to-[#DCCBFF]/35 shadow-lg backdrop-blur-md lg:block"
      />

      <motion.div
        style={{ x: layer1X, y: layer2Y }}
        animate={{ y: [0, 18, 0], rotate: [0, -28, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[16%] right-[16%] hidden h-12 w-12 rounded-full border border-white/85 bg-gradient-to-br from-[#C7EBDD]/45 to-[#BBD9FF]/45 shadow-md backdrop-blur-sm md:block"
      />

      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        animate={{ y: [0, -16, 0], rotate: [18, 45, 18] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[28%] left-[22%] hidden h-10 w-10 rounded-xl border border-white/80 bg-[#F3B9D0]/30 shadow-sm backdrop-blur-sm xl:block"
      />

      {/* Subtle Connecting Nodes SVG */}
      <svg
        className="absolute right-0 top-0 h-[420px] w-[420px] opacity-35"
        viewBox="0 0 420 420"
        fill="none"
      >
        <motion.path
          d="M 80 70 Q 210 130 330 60 T 360 280"
          stroke="url(#ambientLineGrad)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [0, -48] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          cx="80"
          cy="70"
          r="3.5"
          fill="#6558E8"
          animate={{ opacity: [0.3, 0.9, 0.3], scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.circle
          cx="330"
          cy="60"
          r="3.5"
          fill="#25BFC5"
          animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.8 }}
        />
        <defs>
          <linearGradient id="ambientLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6558E8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#25BFC5" stopOpacity="0.45" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
