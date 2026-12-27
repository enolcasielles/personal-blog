import { projectCovers } from 'app/data/project-covers';

// Portada de un proyecto: la línea de la home dibuja aquí lo que hace el
// producto. Es decorativa; el nombre siempre va escrito al lado.
export default function ProjectCover({ id, className = '' }: { id: string; className?: string }) {
  const cover = projectCovers[id];
  if (!cover) return null;

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface text-accent ${className}`}
    >
      <svg viewBox="0 0 360 144" fill="none" className="h-[78%] overflow-visible">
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
