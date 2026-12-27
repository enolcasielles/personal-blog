import Image from 'next/image';
import { Project } from 'app/data/projects';
import { Link } from 'i18n/navigation';

// `cover` reserva el hueco de la imagen: sin capturas, muestra el nombre, para
// que las tarjetas de una misma fila queden alineadas.
export default function ProjectCard({ project, cover = false }: { project: Project; cover?: boolean }) {
  return (
    <article className="group relative">
      {project.images[0] ? (
        <div className="relative aspect-[9/4] overflow-hidden rounded-2xl border border-line bg-surface">
          <Image
            src={project.images[0]}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 540px"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        cover && (
          <div
            aria-hidden="true"
            className="flex aspect-[9/4] items-center justify-center rounded-2xl bg-accent-strong px-6 text-center font-display text-3xl font-semibold text-[#f4f6f3] sm:text-4xl"
          >
            {project.title}
          </div>
        )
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
