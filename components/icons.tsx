import { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function OracleMark(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="28" height="28" rx="10" fill="url(#oracle-mark)" />
      <path
        d="M16 7.5 23.5 21H8.5L16 7.5Z"
        stroke="rgba(255,255,255,0.78)"
        strokeWidth="1.4"
      />
      <circle cx="16" cy="18.2" r="2.2" fill="#D9FF67" />
      <defs>
        <linearGradient id="oracle-mark" x1="5" y1="4" x2="28" y2="30">
          <stop stopColor="#5B45FF" />
          <stop offset="1" stopColor="#1A203C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FeedIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M5 8H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 12H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 16H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="18" cy="16" r="1.75" fill="currentColor" />
    </svg>
  );
}

export function BriefIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="5" y="4.5" width="14" height="15" rx="3.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 9H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8.5 12.5H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8.5 16H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function AlertsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 5.25A4.25 4.25 0 0 0 7.75 9.5v1.37c0 .57-.2 1.13-.55 1.58L5.75 14.3c-.55.69-.07 1.7.8 1.7h10.9c.87 0 1.35-1.01.8-1.7l-1.45-1.85a2.5 2.5 0 0 1-.55-1.58V9.5A4.25 4.25 0 0 0 12 5.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M10.1 18.5c.33.75 1.05 1.25 1.9 1.25s1.57-.5 1.9-1.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function LensIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="5.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 15 19 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="11" cy="11" r="1.75" fill="currentColor" />
    </svg>
  );
}

export function PortfolioIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="5" y="12" width="3" height="7" rx="1.5" fill="currentColor" />
      <rect x="10.5" y="8" width="3" height="11" rx="1.5" fill="currentColor" />
      <rect x="16" y="5" width="3" height="14" rx="1.5" fill="currentColor" />
      <path d="M4.5 19.5H19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="m6 3.5 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M8 12V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m4.5 7.5 3.5-3.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M8 4v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m11.5 8.5-3.5 3.5-3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M5 5 15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
