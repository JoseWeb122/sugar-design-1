import type { CSSProperties } from "react";

/** Hand-drawn cotton boll sprig — a signature motif from the logo. */
export function CottonSprig({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 200" fill="none" className={className} style={style} aria-hidden="true">
      <path
        d="M60 196V96M60 120c-14-6-24-18-28-32M60 104c14-6 22-18 26-30M60 140c-12-4-20-14-24-26"
        stroke="#B6A48E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M40 146c-8-6-12-16-10-26 8 2 16 8 20 16 4-8 12-14 20-16 2 10-2 20-10 26-6 4-14 4-20 0Z"
        fill="#B6A48E"
        fillOpacity="0.45"
      />
      <g>
        <path
          d="M32 88c-9 0-16-7-16-15 0-6 4-11 9-13-2-8 4-15 12-15 3 0 6 1 8 3 3-5 8-8 14-8 9 0 16 7 16 16 0 1 0 2-1 3 6 2 10 8 10 14 0 8-7 15-16 15H32Z"
          fill="#FFFDF8"
          stroke="#B6A48E"
          strokeWidth="2"
        />
        <path d="M40 88c4-7 10-11 18-12 6-1 11-3 15-7" stroke="#B6A48E" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <g>
        <path
          d="M76 46c-7 0-13-6-13-13 0-5 3-9 7-11-2-6 3-12 10-12 3 0 5 1 7 2 2-4 7-7 12-7 7 0 13 6 13 13 0 1 0 2-1 3 5 2 8 6 8 12 0 7-6 13-13 13H76Z"
          fill="#FFFDF8"
          stroke="#B6A48E"
          strokeWidth="1.8"
        />
      </g>
      <circle cx="60" cy="196" r="2.4" fill="#B97F79" />
    </svg>
  );
}

/** Dusty rose brushstroke underline for editorial headings. */
export function BrushStroke({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 26" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 16c48-9 96-12 146-11 50 1 100 5 148 12-40 6-84 8-128 8-56 0-118-1-166-9Z"
        fill="#B97F79"
        fillOpacity="0.35"
      />
      <path d="M18 20c62-4 126-5 188-2" stroke="#B97F79" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
    </svg>
  );
}

/** Small heart motif used throughout the brand. */
export function HeartMotif({ className = "", filled = true }: { className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 32 30" className={className} aria-hidden="true">
      <path
        d="M16 27C9 22 3 17 3 11.5 3 7 6.4 3.5 10.6 3.5c2.4 0 4.3 1.1 5.4 2.8 1.1-1.7 3-2.8 5.4-2.8C25.6 3.5 29 7 29 11.5 29 17 23 22 16 27Z"
        fill={filled ? "#B97F79" : "none"}
        stroke="#B97F79"
        strokeWidth={filled ? 0 : 1.6}
      />
    </svg>
  );
}

/** Ornamental divider: thin rules flanking a heart. */
export function HeartDivider({ className = "", label }: { className?: string; label?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-10 bg-gingham sm:w-16" />
      {label ? (
        <span className="eyebrow text-rose">{label}</span>
      ) : (
        <HeartMotif className="h-3.5 w-3.5 opacity-80" />
      )}
      <span className="h-px w-10 bg-gingham sm:w-16" />
    </div>
  );
}

/** Section eyebrow: small caps label with a heart on either side. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2 eyebrow text-rose ${className}`}>
      <HeartMotif className="h-2.5 w-2.5 shrink-0 opacity-70" />
      <span>{children}</span>
      <HeartMotif className="h-2.5 w-2.5 shrink-0 opacity-70" />
    </p>
  );
}

/** Gingham ribbon strip used to separate sections. */
export function GinghamStrip({ className = "" }: { className?: string }) {
  return <div className={`gingham h-3 w-full opacity-80 ${className}`} aria-hidden="true" />;
}
