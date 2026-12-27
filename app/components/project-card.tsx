import LineCover from 'app/components/line-cover';
import { projectCovers } from 'app/data/project-covers';
import { Project } from 'app/data/projects';
import { Link } from 'i18n/navigation';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <LineCover
        cover={projectCovers[project.id]}
        className="mb-5 aspect-[9/4] transition-colors duration-300 group-hover:border-accent"
      />
      <h3 className="heading-3">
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
