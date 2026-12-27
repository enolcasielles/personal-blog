import { logoEnd, logoPath } from 'app/lib/logo';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="2 6 60 50" fill="none" aria-hidden="true" className={className}>
      <path d={logoPath} stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
      <circle {...logoEnd} r="6.5" fill="currentColor" />
    </svg>
  );
}
