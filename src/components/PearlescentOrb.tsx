import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface PearlescentOrbProps {
  variant?: 'hero' | 'manifesto' | 'footer';
  className?: string;
}

/**
 * Exact OFF+BRAND Pearlescent Orb & Dashed Orbital Lines recipe:
 * - Softly irregular translucent sphere inside a strict circular mask
 * - Pink light at 10% 35%, Yellow at 80% 10%, Blue at 65% 95%, White bloom at 45% 55% (0.65 alpha)
 * - 40px internal Gaussian blur clipped strictly inside the circular mask
 * - Small soft white highlight near upper-right edge + subtle darker translucent lower rim
 * - Two oversized 1px dashed #bfbebe orbital circles with slightly offset centers
 */
export default function PearlescentOrb({ variant = 'hero', className = '' }: PearlescentOrbProps) {
  const { scrollYProgress } = useScroll();
  const driftY = useTransform(scrollYProgress, [0, 1], variant === 'hero' ? [0, 90] : [-30, 60]);

  const orbSizeClass =
    variant === 'hero'
      ? 'w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] lg:w-[560px] lg:h-[560px]'
      : variant === 'manifesto'
      ? 'w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] lg:w-[680px] lg:h-[680px]'
      : 'w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] lg:w-[620px] lg:h-[620px]';

  const stageSizeClass =
    variant === 'hero'
      ? 'w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] lg:w-[720px] lg:h-[720px]'
      : 'w-[500px] h-[500px] sm:w-[680px] sm:h-[680px] lg:w-[780px] lg:h-[780px]';

  return (
    <motion.div
      style={{ y: driftY }}
      aria-hidden="true"
      className={`pointer-events-none select-none flex items-center justify-center relative ${stageSizeClass} ${className}`}
    >
      {/* Orbital Ring 1 — 1px dashed #bfbebe */}
      <div
        className="absolute rounded-full border border-dashed border-[#bfbebe]"
        style={{
          width: variant === 'hero' ? 'clamp(520px, 78vw, 1080px)' : 'clamp(580px, 84vw, 1200px)',
          height: variant === 'hero' ? 'clamp(520px, 78vw, 1080px)' : 'clamp(580px, 84vw, 1200px)',
          transform: 'translate(-28px, -18px)',
        }}
      />

      {/* Orbital Ring 2 — slightly offset center */}
      <div
        className="absolute rounded-full border border-dashed border-[#bfbebe]"
        style={{
          width: variant === 'hero' ? 'clamp(440px, 64vw, 900px)' : 'clamp(460px, 68vw, 960px)',
          height: variant === 'hero' ? 'clamp(440px, 64vw, 900px)' : 'clamp(460px, 68vw, 960px)',
          transform: 'translate(36px, 26px)',
          opacity: 0.85,
        }}
      />

      {/* Pearlescent Sphere Mask (blur strictly INSIDE silhouette) */}
      <div
        className={`ob-orb-shell relative overflow-hidden ${orbSizeClass}`}
        style={{
          borderRadius: '50%',
          backgroundColor: '#f5f4f0',
          boxShadow:
            'inset -16px -28px 56px rgba(96, 134, 168, 0.22), inset 14px 18px 44px rgba(255, 255, 255, 0.8)',
        }}
      >
        {/* Blurred internal colour field */}
        <div
          className="absolute inset-[-12%] ob-orb-layer-a"
          style={{
            filter: 'blur(40px)',
            background:
              'radial-gradient(circle at 10% 35%, rgba(240, 107, 168, 0.92) 0%, transparent 52%), ' +
              'radial-gradient(circle at 80% 10%, rgba(250, 203, 14, 0.92) 0%, transparent 52%)',
          }}
        />
        <div
          className="absolute inset-[-12%] ob-orb-layer-b"
          style={{
            filter: 'blur(40px)',
            background:
              'radial-gradient(circle at 65% 95%, rgba(120, 186, 230, 0.95) 0%, transparent 56%), ' +
              'radial-gradient(circle at 45% 55%, rgba(255, 255, 255, 0.65) 0%, transparent 48%)',
          }}
        />

        {/* Soft milky center bloom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 45% 52%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.18) 38%, transparent 66%)',
          }}
        />

        {/* Small upper-right soft white specular highlight */}
        <div
          className="absolute rounded-full"
          style={{
            width: '30%',
            height: '20%',
            top: '13%',
            right: '16%',
            transform: 'rotate(24deg)',
            background: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.85) 0%, transparent 72%)',
            filter: 'blur(12px)',
          }}
        />

        {/* Translucent subtle darker lower rim for resin/soap-film tangibility */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 50% 112%, rgba(65, 88, 118, 0.28) 0%, transparent 45%)',
          }}
        />
      </div>
    </motion.div>
  );
}
