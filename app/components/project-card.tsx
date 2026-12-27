import Image from 'next/image';
import { Project } from 'app/data/projects';
import { Link } from 'i18n/navigation';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      {project.images[0] && (
        <div className="relative aspect-[9/4] overflow-hidden rounded-2xl border border-line bg-surface">
          <Image
            src={project.images[0]}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 540px"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
          />
        </div>
      )}
      <h3 className="heading-3 mt-5">
        <Link
          href={`/projects/${project.id}`}
          className="decoration-accent decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-1.5 leading-relaxed text-muted">{project.summary}</p>
    </article>
  );
}
