import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

interface Gliding3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  delay?: number;
}

/**
 * Hardware-accelerated 3D Gliding Card:
 * - Smooth scroll-driven 3D entrance glide (rotateX: 7deg -> 0deg, y: 32px -> 0px).
 * - Fine-pointer (laptop/desktop) cursor-tracking 3D tilt + gliding glass specular sheen.
 * - Automatically disables tilt listeners on touch/mobile for native 60fps scrolling.
 */
export default function Gliding3DCard({
  children,
  className = '',
  maxTilt = 6.5,
  delay = 0,
}: Gliding3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [enableTilt, setEnableTilt] = useState(false);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotX = useSpring(rawRotX, { stiffness: 180, damping: 22, mass: 0.4 });
  const rotY = useSpring(rawRotY, { stiffness: 180, damping: 22, mass: 0.4 });
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 160, damping: 26 });

  const sheenBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.34), transparent 55%)`;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnableTilt(isFine && !reduced);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotY.set((px - 0.5) * maxTilt * 2);
    rawRotX.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    if (!enableTilt) return;
    rawRotX.set(0);
    rawRotY.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32, rotateX: 6 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.165, 0.84, 0.44, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateX: rotX,
          rotateY: rotY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full will-change-transform"
      >
        {children}

        {/* Gliding specular glass sheen following pointer (desktop/laptop only) */}
        {enableTilt && (
          <motion.div
            aria-hidden="true"
            style={{
              background: sheenBg,
              opacity: smoothGlareOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[9.5px]"
          />
        )}
      </motion.div>
    </motion.div>
  );
}
