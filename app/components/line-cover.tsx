import { LineDrawing } from 'app/data/project-covers';

// Portada de un proyecto o de un caso, dibujada con la línea de la home. Es
// decorativa; el nombre siempre va escrito al lado.
export default function LineCover({ cover, className = '' }: { cover?: LineDrawing; className?: string }) {
  if (!cover) return null;

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface text-accent ${className}`}
    >
      <svg viewBox="0 0 360 144" fill="none" className="h-[78%] overflow-visible">
        {cover.ghost && (
          <path
            d={cover.ghost}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeDasharray="4 5"
            strokeLinejoin="round"
            opacity="0.5"
          />
        )}
        <path
          d={cover.path}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={cover.end[0]} cy={cover.end[1]} r="5" fill="currentColor" />
      </svg>
    </div>
  );
}
