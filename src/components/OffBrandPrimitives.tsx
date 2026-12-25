import React from 'react';

interface ArrowIconProps {
  diagonal?: boolean;
  className?: string;
}

export function ArrowGlyph({ diagonal = false, className = '' }: ArrowIconProps) {
  if (diagonal) {
    return (
      <svg
        width="13"
        height="13"
        viewBox="0 0 13 13"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <path
          d="M2.5 10.5L10.5 2.5M10.5 2.5H4M10.5 2.5V9"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
      </svg>
    );
  }
  return (
    <svg
      width="14"
      height="12"
      viewBox="0 0 14 12"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M1 6H12.5M12.5 6L8 1.5M12.5 6L8 10.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function PlusMark({ light = true, size = 28, className = '' }: { light?: boolean; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M15 4V26M4 15H26"
        stroke={light ? '#ffffff' : '#1d1d1d'}
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

function RollingLabel({ text }: { text: string }) {
  return (
    <span className="ob-roll-clip">
      <span className="ob-roll-inner">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </span>
  );
}

interface CapsuleProps {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  diagonal?: boolean;
  className?: string;
}

export function SmallCapsule({
  label,
  href,
  onClick,
  external = false,
  diagonal = false,
  className = '',
}: CapsuleProps) {
  const baseClass = `ob-roll-trigger ob-glass-canvas ob-focus inline-flex items-center justify-center gap-[7.6px] h-[42px] min-w-[152px] sm:min-w-[171px] px-5 text-[#1d1d1d] rounded-[95.2px] ob-label whitespace-nowrap cursor-pointer transition-colors duration-200 hover:bg-[#f1f0ec]/85 ${className}`;

  const content = (
    <>
      <RollingLabel text={label} />
      <ArrowGlyph diagonal={diagonal || external} />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        onClick={onClick}
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}

export function ClosingCapsule({
  label,
  href,
  onClick,
  className = '',
}: CapsuleProps) {
  const baseClass = `ob-roll-trigger ob-glass-canvas ob-focus inline-flex items-center justify-center gap-3 w-full max-w-[305px] h-[58px] sm:h-[75px] px-6 sm:px-7 text-[#1d1d1d] rounded-full ob-action-large whitespace-nowrap cursor-pointer transition-colors duration-200 hover:bg-[#f1f0ec]/85 ${className}`;

  const content = (
    <>
      <RollingLabel text={label} />
      <ArrowGlyph className="w-[16px] h-[14px] sm:w-[18px] sm:h-[16px]" />
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}

export function ArrowTextLink({
  label,
  href,
  onClick,
  external = false,
  className = '',
}: CapsuleProps) {
  const baseClass = `ob-roll-trigger ob-arrow-track ob-focus inline-flex items-center justify-between gap-[8px] ob-label text-[#1d1d1d] whitespace-nowrap cursor-pointer ${className}`;

  const content = (
    <>
      <RollingLabel text={label} />
      <ArrowGlyph diagonal={external} />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        onClick={onClick}
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}

export function OutlineLabel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center border border-[#1d1d1d]/85 rounded-[6.5px] px-[7px] py-[4px] ob-eyebrow text-[#1d1d1d] whitespace-nowrap bg-white/30 backdrop-blur-sm ${className}`}
    >
      {children}
    </span>
  );
}
