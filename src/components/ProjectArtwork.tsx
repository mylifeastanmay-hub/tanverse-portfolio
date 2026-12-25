import React from 'react';
import type { ProjectArtworkKey } from '../data/portfolioData';

/**
 * Gallery-grade 1:1 square artwork frames reflecting each project's real design system.
 * Colour intensity lives strictly inside these rounded 9.5px proof frames.
 */
export default function ProjectArtwork({ artworkKey, className = '' }: { artworkKey: ProjectArtworkKey; className?: string }) {
  switch (artworkKey) {
    case 'tredmart':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{
            background:
              'radial-gradient(circle at 72% 28%, rgba(245, 198, 128, 0.28), transparent 46%), radial-gradient(circle at 22% 76%, rgba(120, 186, 230, 0.24), transparent 50%), linear-gradient(155deg, #101216 0%, #171a21 55%, #0c0d10 100%)',
          }}
        >
          {/* Minimal studio commerce geometry */}
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="tmGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#a7b4c4" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="tmRim" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8e1ba" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#78bae6" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            {/* Subtle studio podium rings */}
            <ellipse cx="228" cy="312" rx="145" ry="26" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
            <ellipse cx="228" cy="312" rx="102" ry="18" fill="none" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 5" />
            {/* Sleek dark device / storefront card silhouette */}
            <rect x="86" y="76" width="283" height="196" rx="14" fill="#14171d" stroke="url(#tmRim)" strokeWidth="1.2" />
            <rect x="102" y="92" width="251" height="164" rx="8" fill="#1c2028" />
            {/* Product grid tiles inside storefront */}
            <rect x="116" y="128" width="68" height="84" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
            <circle cx="150" cy="158" r="18" fill="url(#tmGlow)" opacity="0.88" />
            <rect x="128" y="186" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.55)" />
            <rect x="128" y="196" width="26" height="4" rx="2" fill="rgba(245,198,128,0.75)" />

            <rect x="193" y="128" width="68" height="84" rx="6" fill="rgba(255,255,255,0.09)" stroke="rgba(245,198,128,0.45)" />
            <rect x="211" y="142" width="32" height="32" rx="6" fill="rgba(255,255,255,0.82)" />
            <rect x="205" y="186" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
            <rect x="205" y="196" width="30" height="4" rx="2" fill="rgba(120,186,230,0.85)" />

            <rect x="270" y="128" width="68" height="84" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
            <rect x="288" y="144" width="32" height="28" rx="4" fill="rgba(120,186,230,0.45)" />
            <rect x="282" y="186" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
            <rect x="282" y="196" width="22" height="4" rx="2" fill="rgba(255,255,255,0.35)" />

            {/* Top storefront bar */}
            <circle cx="122" cy="109" r="3" fill="rgba(255,255,255,0.55)" />
            <rect x="132" y="106" width="54" height="5" rx="2.5" fill="rgba(255,255,255,0.72)" />
            <rect x="280" y="103" width="58" height="12" rx="6" fill="rgba(245,198,128,0.22)" stroke="rgba(245,198,128,0.65)" />
            <rect x="116" y="226" width="110" height="14" rx="7" fill="rgba(255,255,255,0.9)" />
            <rect x="234" y="226" width="104" height="14" rx="7" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
            {/* Studio label */}
            <text x="34" y="48" fill="rgba(255,255,255,0.65)" fontFamily="Inter, sans-serif" fontSize="12" letterSpacing="2">
              TREDMART.COM · LIVE
            </text>
          </svg>
        </div>
      );

    case 'aegis':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{ background: '#0D1117' }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {/* Subtle Telemetry Grid */}
            <g stroke="#21262D" strokeWidth="1">
              <line x1="0" y1="90" x2="455" y2="90" />
              <line x1="0" y1="180" x2="455" y2="180" />
              <line x1="0" y1="270" x2="455" y2="270" />
              <line x1="0" y1="360" x2="455" y2="360" />
            </g>
            {/* Telemetry Panel 1: Violet Gauge Arc */}
            <rect x="34" y="72" width="184" height="184" rx="8" fill="#161B22" stroke="#30363D" strokeWidth="1.2" />
            <circle cx="126" cy="172" r="54" fill="none" stroke="#30363D" strokeWidth="10" />
            <circle
              cx="126"
              cy="172"
              r="54"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="10"
              strokeDasharray="248 340"
              strokeLinecap="butt"
              transform="rotate(-90 126 172)"
            />
            <text x="126" y="170" textAnchor="middle" fill="#E6EDF3" fontFamily="monospace" fontSize="26">
              99.4%
            </text>
            <text x="126" y="191" textAnchor="middle" fill="#8B949E" fontFamily="monospace" fontSize="9" letterSpacing="2">
              CACHE HIT
            </text>
            <circle cx="52" cy="92" r="4" fill="#2DD4BF" />
            <text x="64" y="96" fill="#8B949E" fontFamily="monospace" fontSize="9" letterSpacing="2">
              PII GUARD
            </text>

            {/* Telemetry Panel 2: Latency Readout */}
            <rect x="236" y="72" width="184" height="184" rx="8" fill="#161B22" stroke="#30363D" strokeWidth="1.2" />
            <text x="256" y="98" fill="#8B949E" fontFamily="monospace" fontSize="9" letterSpacing="2">
              P99 LATENCY
            </text>
            <text x="256" y="148" fill="#2DD4BF" fontFamily="monospace" fontSize="42">
              3.2
            </text>
            <text x="336" y="148" fill="#8B949E" fontFamily="monospace" fontSize="14">
              ms
            </text>
            <polyline
              points="254,218 278,206 302,212 326,186 350,194 374,178 400,182"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2.4"
            />

            {/* Bottom Wide Sparkline Panel */}
            <rect x="34" y="256" width="386" height="80" rx="8" fill="#161B22" stroke="#30363D" strokeWidth="1.2" />
            <text x="52" y="279" fill="#8B949E" fontFamily="monospace" fontSize="9" letterSpacing="2">
              [CREDIT_CARD_1] · [AADHAAR_1] · [API_KEY_1] — REDACTED
            </text>
            <polyline
              points="52,320 86,312 122,316 158,298 194,304 232,292 268,296 304,286 340,291 378,284 402,288"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2"
            />
            <text x="34" y="48" fill="#2DD4BF" fontFamily="monospace" fontSize="11" letterSpacing="2.5">
              ● TELEMETRY · ZERO-TRUST PROXY
            </text>
          </svg>
        </div>
      );

    case 'sentinel':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{ background: '#0D0D0D' }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {/* Concentric Radar Rings */}
            <g stroke="rgba(0,255,135,0.2)" fill="none" strokeWidth="1">
              <circle cx="228" cy="204" r="142" strokeDasharray="4 6" />
              <circle cx="228" cy="204" r="98" />
              <circle cx="228" cy="204" r="54" strokeDasharray="2 4" />
            </g>
            {/* Voice FFT Spectral Bars */}
            <g fill="#00FF87">
              {Array.from({ length: 24 }).map((_, i) => {
                const h = 18 + Math.round(Math.abs(Math.sin(i * 0.55 + 0.6)) * 116);
                const x = 66 + i * 13.8;
                const isAlert = i >= 16 && i <= 18;
                return (
                  <rect
                    key={i}
                    x={x}
                    y={244 - h}
                    width="7.5"
                    height={h}
                    rx="1"
                    fill={isAlert ? '#FF4365' : '#00FF87'}
                    opacity={isAlert ? 0.95 : 0.35 + (h / 134) * 0.65}
                  />
                );
              })}
            </g>
            {/* Terminal Readout Strip */}
            <rect x="36" y="250" width="383" height="82" rx="6" fill="#141414" stroke="#262626" strokeWidth="1.2" />
            <text x="54" y="278" fill="#00FF87" fontFamily="monospace" fontSize="11">
              $ sentinel_core_v3.pte --int8 --offline
            </text>
            <text x="54" y="300" fill="#A1A1AA" fontFamily="monospace" fontSize="10">
              LATENCY: 2.84ms · SIZE: 155 KB · EGRESS: 0 KB
            </text>
            <text x="54" y="320" fill="#FF4365" fontFamily="monospace" fontSize="10">
              ! COERCION SIGNAL DETECTED [98.4% CONF]
            </text>
            <text x="36" y="48" fill="#00FF87" fontFamily="monospace" fontSize="11" letterSpacing="2">
              EXECUTORCH · ON-DEVICE
            </text>
          </svg>
        </div>
      );

    case 'anantam':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{ background: '#FAFBFC' }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {/* Clean White Card Header */}
            <text x="34" y="48" fill="#8A93A2" fontFamily="monospace" fontSize="11" letterSpacing="2">
              NDVI PARCEL TELEMETRY
            </text>
            {/* 4x3 Field Grid */}
            {[
              '#0E9F6E', '#5BD0A4', '#0E9F6E', '#0E9F6E',
              '#5BD0A4', '#E4E8EC', '#DC2626', '#5BD0A4',
              '#0E9F6E', '#0E9F6E', '#5BD0A4', '#C7CDD6',
            ].map((color, idx) => {
              const col = idx % 4;
              const row = Math.floor(idx / 4);
              const x = 34 + col * 99;
              const y = 66 + row * 64;
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y={y}
                    width="89"
                    height="56"
                    rx="6"
                    fill={color === '#DC2626' ? '#FEE2E2' : color === '#E4E8EC' ? '#FFFFFF' : color}
                    fillOpacity={color === '#0E9F6E' ? 0.88 : color === '#5BD0A4' ? 0.65 : 1}
                    stroke={color === '#DC2626' ? '#DC2626' : '#E4E8EC'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={x + 12}
                    y={y + 22}
                    fontFamily="monospace"
                    fontSize="10"
                    fill={color === '#0E9F6E' ? '#FFFFFF' : color === '#DC2626' ? '#DC2626' : '#111827'}
                  >
                    P-{String(idx + 1).padStart(2, '0')}
                  </text>
                  <text
                    x={x + 12}
                    y={y + 42}
                    fontFamily="monospace"
                    fontSize="12"
                    fill={color === '#0E9F6E' ? '#FFFFFF' : '#111827'}
                  >
                    {(0.38 + ((idx * 17) % 45) / 100).toFixed(2)}
                  </text>
                </g>
              );
            })}
            {/* Traction Metric Footer Card (kept comfortably above frosted caption pill) */}
            <rect x="34" y="264" width="387" height="68" rx="6" fill="#FFFFFF" stroke="#E4E8EC" strokeWidth="1.2" />
            <text x="54" y="290" fill="#8A93A2" fontFamily="monospace" fontSize="10" letterSpacing="1.5">
              CHEMICAL SAVED
            </text>
            <text x="54" y="318" fill="#0E9F6E" fontFamily="monospace" fontSize="25">
              -32.1%
            </text>
            <line x1="210" y1="278" x2="210" y2="320" stroke="#E4E8EC" strokeWidth="1" />
            <text x="232" y="290" fill="#8A93A2" fontFamily="monospace" fontSize="10" letterSpacing="1.5">
              MEAN EXG INDEX
            </text>
            <text x="232" y="318" fill="#111827" fontFamily="monospace" fontSize="25">
              0.74
            </text>
          </svg>
        </div>
      );

    case 'resumefit':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{ background: '#FBFAF8' }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <text x="34" y="48" fill="#8A8E99" fontFamily="monospace" fontSize="11" letterSpacing="2">
              ATS FITMENT · RUNWAY
            </text>
            {/* Main White Resume Sheet */}
            <rect x="34" y="72" width="234" height="298" rx="6" fill="#FFFFFF" stroke="#E7E4DE" strokeWidth="1.2" />
            <rect x="54" y="96" width="118" height="12" fill="#14151A" />
            <rect x="54" y="116" width="76" height="6" fill="#8A8E99" />
            <line x1="54" y1="138" x2="248" y2="138" stroke="#E7E4DE" strokeWidth="1" />
            {/* Highlighted XYZ bullet */}
            <rect x="54" y="154" width="194" height="44" fill="#E5EBFF" />
            <rect x="54" y="154" width="3" height="44" fill="#2F5BFF" />
            <rect x="68" y="166" width="154" height="6" fill="#14151A" opacity="0.78" />
            <rect x="68" y="180" width="118" height="5" fill="#2F5BFF" opacity="0.65" />
            {/* Secondary lines */}
            {[216, 234, 252, 280, 298, 316, 334].map((y, idx) => (
              <rect key={y} x="54" y={y} width={idx % 2 === 0 ? 176 : 138} height="5" fill="#E7E4DE" />
            ))}
            {/* Score Column */}
            <rect x="284" y="72" width="137" height="142" rx="6" fill="#FFFFFF" stroke="#E7E4DE" strokeWidth="1.2" />
            <text x="304" y="100" fill="#8A8E99" fontFamily="monospace" fontSize="10" letterSpacing="1.6">
              SCORE
            </text>
            <text x="304" y="162" fill="#2F5BFF" fontFamily="Inter, sans-serif" fontSize="54" fontWeight="500">
              94
            </text>
            <rect x="304" y="182" width="96" height="6" fill="#E5EBFF" />
            <rect x="304" y="182" width="88" height="6" fill="#2F5BFF" />

            <rect x="284" y="228" width="137" height="142" rx="6" fill="#2F5BFF" />
            <text x="304" y="256" fill="#E5EBFF" fontFamily="monospace" fontSize="10" letterSpacing="1.5">
              KEYWORDS
            </text>
            <text x="304" y="302" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34">
              18/19
            </text>
            <text x="304" y="328" fill="#E5EBFF" fontFamily="monospace" fontSize="10">
              PDF · ZERO UPLOAD
            </text>
          </svg>
        </div>
      );

    case 'meshweaver':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{
            backgroundColor: '#173A66',
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '20px 20px, 20px 20px, 100px 100px, 100px 100px',
          }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <pattern id="mwHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="8" stroke="#9FC6FF" strokeWidth="2" strokeOpacity="0.45" />
              </pattern>
            </defs>
            {/* Registration Marks */}
            <text x="18" y="30" fill="#9FC6FF" fontFamily="monospace" fontSize="14">+</text>
            <text x="424" y="30" fill="#9FC6FF" fontFamily="monospace" fontSize="14">+</text>
            <text x="44" y="48" fill="#EAF3FF" fontFamily="monospace" fontSize="10" letterSpacing="2">
              KADEMLIA-160 · XOR TOPOLOGY
            </text>
            {/* Dashed Gossip Links */}
            <g stroke="#9FC6FF" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.7">
              <line x1="112" y1="128" x2="246" y2="106" />
              <line x1="246" y1="106" x2="352" y2="188" />
              <line x1="112" y1="128" x2="146" y2="274" />
              <line x1="246" y1="106" x2="262" y2="264" />
              <line x1="146" y1="274" x2="262" y2="264" />
              <line x1="262" y1="264" x2="352" y2="188" />
            </g>
            {/* Active solid routed hop */}
            <line x1="112" y1="128" x2="262" y2="264" stroke="#EAF3FF" strokeWidth="2.2" />
            {/* Nodes (square blueprint drafting boxes) */}
            {[
              { x: 84, y: 100, label: 'N01', sub: '12%', active: false },
              { x: 218, y: 78, label: 'N02', sub: '48%', active: false },
              { x: 324, y: 160, label: 'N03', sub: '74%', active: false },
              { x: 118, y: 246, label: 'N04', sub: '31%', active: false },
              { x: 234, y: 236, label: 'N05', sub: '08%', active: true },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.x}
                  y={node.y}
                  width="56"
                  height="56"
                  fill={node.active ? 'url(#mwHatch)' : '#173A66'}
                  stroke={node.active ? '#EAF3FF' : '#9FC6FF'}
                  strokeWidth={node.active ? 2 : 1.2}
                />
                <text x={node.x + 10} y={node.y + 24} fill="#EAF3FF" fontFamily="monospace" fontSize="11">
                  {node.label}
                </text>
                <text x={node.x + 10} y={node.y + 42} fill="#9FC6FF" fontFamily="monospace" fontSize="10">
                  {node.sub}
                </text>
              </g>
            ))}
            {/* Engineering Title Block */}
            <rect x="252" y="286" width="172" height="52" fill="#173A66" stroke="#9FC6FF" strokeWidth="1" />
            <line x1="252" y1="312" x2="424" y2="312" stroke="#9FC6FF" strokeWidth="1" />
            <text x="262" y="303" fill="#EAF3FF" fontFamily="monospace" fontSize="9">
              PROJECT: MESHWEAVER
            </text>
            <text x="262" y="329" fill="#9FC6FF" fontFamily="monospace" fontSize="9">
              0 MB BROKER · REV 2.0
            </text>
          </svg>
        </div>
      );

    case 'lumenwall':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{
            background:
              'radial-gradient(circle at 26% 24%, rgba(56, 189, 248, 0.34), transparent 48%), radial-gradient(circle at 76% 62%, rgba(139, 92, 246, 0.38), transparent 52%), linear-gradient(155deg, #07090F 0%, #0D1324 58%, #07090F 100%)',
          }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="lwGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#EC4899" stopOpacity="0.24" />
              </linearGradient>
              <linearGradient id="lwRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            {/* Header */}
            <text x="34" y="48" fill="#38BDF8" fontFamily="monospace" fontSize="11" letterSpacing="2">
              ● WEBGL2 · WIN32 WORKERW
            </text>
            {/* Layered refracting glass orbs */}
            <circle cx="176" cy="186" r="88" fill="url(#lwGlass)" stroke="url(#lwRim)" strokeWidth="1.4" />
            <circle cx="282" cy="164" r="64" fill="rgba(139,92,246,0.22)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
            {/* Smoked glass desktop preview frame */}
            <rect x="44" y="96" width="367" height="202" rx="16" fill="rgba(15, 20, 34, 0.56)" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1.3" />
            {/* Desktop icon column inside preview */}
            {[0, 1, 2].map((row) => (
              <g key={row}>
                <rect x="64" y={118 + row * 48} width="24" height="24" rx="6" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.28)" />
                <rect x="64" y={147 + row * 48} width="28" height="4" rx="2" fill="rgba(255,255,255,0.65)" />
              </g>
            ))}
            {/* Floating glass clock widget */}
            <rect x="148" y="138" width="160" height="72" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" />
            <text x="228" y="182" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="600">
              10:42
            </text>
            <text x="228" y="199" textAnchor="middle" fill="#38BDF8" fontFamily="monospace" fontSize="9" letterSpacing="2">
              LOOP SEAM · 0.000
            </text>
            {/* Bottom contrast bar safely above caption pill */}
            <rect x="64" y="256" width="327" height="24" rx="12" fill="rgba(7,9,15,0.72)" stroke="rgba(255,255,255,0.16)" />
            <circle cx="80" cy="268" r="4" fill="#38BDF8" />
            <text x="92" y="272" fill="#E2E8F0" fontFamily="monospace" fontSize="9" letterSpacing="1.2">
              WCAG 7.4:1 AAA · 60 FPS · AUTO-PAUSE
            </text>
          </svg>
        </div>
      );

    case 'clauseshield':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{ background: '#F7F8FA' }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {/* Institutional Term Sheet header */}
            <text x="34" y="48" fill="#818A9C" fontFamily="IBM Plex Sans, sans-serif" fontSize="11" letterSpacing="2">
              CUAD 14-CLASS · ZERO-UPLOAD PDF
            </text>
            {/* Soft navy summary band */}
            <rect x="34" y="66" width="387" height="68" fill="#DCE4F2" stroke="#16315C" strokeWidth="1" />
            <text x="52" y="96" fill="#0E1B33" fontFamily="Georgia, serif" fontSize="26" fontWeight="600">
              74 / 100
            </text>
            <text x="52" y="116" fill="#16315C" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" letterSpacing="1.5">
              CONTRACT RISK SCORE · 3 CRITICAL
            </text>
            <rect x="298" y="84" width="106" height="28" fill="#16315C" />
            <text x="351" y="102" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Sans, sans-serif" fontSize="10" letterSpacing="1.2">
              4 REDLINE DIFFS
            </text>
            {/* Ruled clause audit ledger (kept comfortably above caption pill) */}
            {[
              { y: 152, tag: 'CRITICAL', color: '#991B1B', bg: '#FEE2E2', title: 'Uncapped Liability §8.2' },
              { y: 204, tag: 'HIGH', color: '#9A3412', bg: '#FFEDD5', title: 'Prior-IP Capture §5.1' },
              { y: 256, tag: 'CLEAN', color: '#166534', bg: '#DCFCE7', title: 'Mutual Confidentiality §4' },
            ].map((row) => (
              <g key={row.title}>
                <rect x="34" y={row.y} width="387" height="44" fill="#FFFFFF" stroke="#DDE2EA" strokeWidth="1" />
                <rect x="48" y={row.y + 12} width="72" height="20" fill={row.bg} />
                <text x="84" y={row.y + 26} textAnchor="middle" fill={row.color} fontFamily="monospace" fontSize="9" fontWeight="600">
                  {row.tag}
                </text>
                <text x="134" y={row.y + 26} fill="#0E1B33" fontFamily="IBM Plex Sans, sans-serif" fontSize="12" fontWeight="500">
                  {row.title}
                </text>
                <line x1="364" y1={row.y + 22} x2="404" y2={row.y + 22} stroke="#16315C" strokeWidth="2" />
              </g>
            ))}
            <text x="34" y="324" fill="#818A9C" fontFamily="monospace" fontSize="9" letterSpacing="1.2">
              DEONTIC ASYMMETRY · 3.2× VENDOR-FAVORED
            </text>
          </svg>
        </div>
      );

    case 'evalforge':
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{ background: '#0B0B16' }}
        >
          <svg viewBox="0 0 455 455" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="efAurora" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C5CFF" />
                <stop offset="52%" stopColor="#36E0D0" />
                <stop offset="100%" stopColor="#FF7AC6" />
              </linearGradient>
            </defs>
            {/* Header */}
            <text x="34" y="48" fill="#36E0D0" fontFamily="monospace" fontSize="11" letterSpacing="2">
              ● AURORA · RAG EVAL + ROUTER
            </text>
            {/* Lost-in-the-Middle U-Curve Panel */}
            <rect x="34" y="66" width="387" height="148" rx="8" fill="#15152A" stroke="#2A2A45" strokeWidth="1.2" />
            <text x="52" y="90" fill="#9CA3AF" fontFamily="monospace" fontSize="9" letterSpacing="1.6">
              LOST-IN-THE-MIDDLE ATTENTION CURVE
            </text>
            <path
              d="M 56 122 C 122 198, 332 198, 398 122"
              fill="none"
              stroke="url(#efAurora)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Highlighted chunk dots */}
            <circle cx="72" cy="134" r="5" fill="#36E0D0" />
            <circle cx="228" cy="179" r="6" fill="#FF7AC6" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="384" cy="134" r="5" fill="#7C5CFF" />
            <text x="228" y="198" textAnchor="middle" fill="#FF7AC6" fontFamily="monospace" fontSize="9">
              MIDDLE TROUGH RISK · REORDER EDGES-FIRST
            </text>

            {/* Bottom Dual Metric Cards (safely above caption pill) */}
            <rect x="34" y="230" width="186" height="92" rx="8" fill="#15152A" stroke="#2A2A45" strokeWidth="1.2" />
            <text x="52" y="254" fill="#9CA3AF" fontFamily="monospace" fontSize="9" letterSpacing="1.4">
              FAITHFULNESS
            </text>
            <text x="52" y="294" fill="url(#efAurora)" fontFamily="monospace" fontSize="34" fontWeight="700">
              91.4%
            </text>
            <text x="52" y="311" fill="#36E0D0" fontFamily="monospace" fontSize="9">
              &lt;10ms ATOMIC CHECK
            </text>

            <rect x="235" y="230" width="186" height="92" rx="8" fill="#15152A" stroke="#2A2A45" strokeWidth="1.2" />
            <text x="253" y="254" fill="#9CA3AF" fontFamily="monospace" fontSize="9" letterSpacing="1.4">
              FRUGALGPT SAVE
            </text>
            <text x="253" y="294" fill="#FFFFFF" fontFamily="monospace" fontSize="34" fontWeight="700">
              −68%
            </text>
            <text x="253" y="311" fill="#7C5CFF" fontFamily="monospace" fontSize="9">
              PARETO ROUTE ACTIVE
            </text>
          </svg>
        </div>
      );
  }
}
