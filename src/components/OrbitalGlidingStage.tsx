import React, { useEffect } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Persistent 3D Gliding Orbital Stage behind the entire portfolio.
 * - Fixed full-viewport backdrop with perspective(1400px) and preserve-3d.
 * - Pearlescent OFF+BRAND orb glides smoothly across sections as the user scrolls,
 *   plus subtle pointer-reactive 3D parallax on laptop/desktop fine pointers.
 * - External soft pastel aura blooms behind every frosted glass panel (.ob-glass)
 *   so glassmorphism visibly refracts shifting pink/yellow/blue light.
 * - Three 3D orbital rings (two dashed #bfbebe + one frosted luminous arc) rotate
 *   smoothly in 3D space with scroll progress.
 */
export default function OrbitalGlidingStage() {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 42,
    damping: 20,
    mass: 0.9,
  });

  // Choreographed 3D glide path across all chapters (Hero -> About -> Work -> Capabilities -> Proof -> Footer)
  const orbX = useTransform(
    smoothScroll,
    [0, 0.18, 0.38, 0.58, 0.78, 1],
    ['0vw', '24vw', '-22vw', '6vw', '-20vw', '18vw']
  );
  const orbY = useTransform(
    smoothScroll,
    [0, 0.18, 0.38, 0.58, 0.78, 1],
    ['0vh', '-4vh', '6vh', '-3vh', '4vh', '10vh']
  );
  const orbScale = useTransform(
    smoothScroll,
    [0, 0.18, 0.38, 0.58, 0.78, 1],
    [1, 1.16, 1.06, 1.12, 0.98, 1.15]
  );
  const orbRotY = useTransform(smoothScroll, [0, 0.38, 0.78, 1], [0, -16, 14, -8]);
  const orbRotX = useTransform(smoothScroll, [0, 0.5, 1], [0, 10, -8]);
  const ringTwist = useTransform(smoothScroll, [0, 1], [0, 120]);

  // Subtle pointer-reactive 3D parallax (fine pointers / desktop & laptop only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springMouseX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springMouseY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 44;
      const ny = (e.clientY / window.innerHeight - 0.5) * 34;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-center justify-center"
      style={{ perspective: '1400px' }}
    >
      {/* Ambient subtle drifting pastel wash so glass cards always refract colour */}
      <motion.div
        style={{
          x: orbX,
          y: orbY,
          scale: orbScale,
        }}
        className="absolute flex items-center justify-center will-change-transform"
      >
        <div
          className="rounded-full opacity-45"
          style={{
            width: 'clamp(360px, 64vw, 880px)',
            height: 'clamp(360px, 64vw, 880px)',
            filter: 'blur(90px)',
            background:
              'radial-gradient(circle at 18% 36%, rgba(240, 107, 168, 0.72) 0%, transparent 50%), ' +
              'radial-gradient(circle at 80% 18%, rgba(250, 203, 14, 0.68) 0%, transparent 50%), ' +
              'radial-gradient(circle at 60% 88%, rgba(120, 186, 230, 0.78) 0%, transparent 52%)',
          }}
        />
      </motion.div>

      {/* Main 3D Gliding Stage */}
      <motion.div
        style={{
          x: orbX,
          y: orbY,
          scale: orbScale,
          rotateX: orbRotX,
          rotateY: orbRotY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex items-center justify-center will-change-transform"
      >
        <motion.div
          style={{
            x: springMouseX,
            y: springMouseY,
            transformStyle: 'preserve-3d',
          }}
          className="relative flex items-center justify-center"
        >
          {/* Outer Flat Dashed Orbital Ring (1px dashed #bfbebe) */}
          <motion.div
            style={{ rotate: ringTwist }}
            className="absolute rounded-full border border-dashed border-[#bfbebe]/90"
          >
            <div
              className="ob-orbit-flat rounded-full"
              style={{
                width: 'clamp(440px, 76vw, 1080px)',
                height: 'clamp(440px, 76vw, 1080px)',
              }}
            />
          </motion.div>

          {/* 3D Tilted Dashed Orbital Ring A */}
          <div
            className="absolute ob-orbit-3d-a rounded-full border border-dashed border-[#1d1d1d]/18"
            style={{
              width: 'clamp(360px, 60vw, 860px)',
              height: 'clamp(360px, 60vw, 860px)',
              transformStyle: 'preserve-3d',
            }}
          />

          {/* 3D Tilted Frosted Luminous Ring B */}
          <div
            className="absolute ob-orbit-3d-b rounded-full border border-white/65"
            style={{
              width: 'clamp(310px, 50vw, 720px)',
              height: 'clamp(310px, 50vw, 720px)',
              boxShadow: 'inset 0 0 18px rgba(255, 255, 255, 0.35), 0 0 18px rgba(120, 186, 230, 0.16)',
              transformStyle: 'preserve-3d',
            }}
          />

          {/* Pearlescent Sphere (blur strictly inside circular mask per OFF+BRAND recipe) */}
          <div
            className="ob-orb-shell relative overflow-hidden"
            style={{
              width: 'clamp(260px, 42vw, 560px)',
              height: 'clamp(260px, 42vw, 560px)',
              borderRadius: '50%',
              backgroundColor: '#f5f4f0',
              boxShadow:
                'inset -16px -28px 56px rgba(96, 134, 168, 0.24), inset 14px 18px 44px rgba(255, 255, 255, 0.85)',
            }}
          >
            {/* Internal blurred colour fields */}
            <div
              className="absolute inset-[-12%] ob-orb-layer-a"
              style={{
                filter: 'blur(40px)',
                background:
                  'radial-gradient(circle at 10% 35%, rgba(240, 107, 168, 0.94) 0%, transparent 52%), ' +
                  'radial-gradient(circle at 80% 10%, rgba(250, 203, 14, 0.94) 0%, transparent 52%)',
              }}
            />
            <div
              className="absolute inset-[-12%] ob-orb-layer-b"
              style={{
                filter: 'blur(40px)',
                background:
                  'radial-gradient(circle at 65% 95%, rgba(120, 186, 230, 0.96) 0%, transparent 56%), ' +
                  'radial-gradient(circle at 45% 55%, rgba(255, 255, 255, 0.65) 0%, transparent 48%)',
              }}
            />

            {/* Milky center bloom */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 45% 52%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.16) 40%, transparent 68%)',
              }}
            />

            {/* Upper-right soft white specular highlight */}
            <div
              className="absolute rounded-full"
              style={{
                width: '30%',
                height: '20%',
                top: '13%',
                right: '16%',
                transform: 'rotate(24deg)',
                background: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.88) 0%, transparent 72%)',
                filter: 'blur(12px)',
              }}
            />

            {/* Subtle darker translucent lower rim */}
            <div
              className="absolute inset-0"
              style={{
                borderRadius: '50%',
                background:
                  'radial-gradient(circle at 50% 112%, rgba(65, 88, 118, 0.3) 0%, transparent 46%)',
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
