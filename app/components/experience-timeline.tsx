import { Experience } from 'app/data/experience';

export default function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {experiences.map((experience) => (
        <li key={experience.company} className="grid gap-2 py-7 md:grid-cols-[12rem_1fr] md:gap-8">
          <p className="text-sm leading-7 text-muted">{experience.period}</p>
          <div className="max-w-2xl">
            <h3 className="heading-3">{experience.company}</h3>
            <p className="mt-0.5 font-medium">{experience.title}</p>
            <p className="mt-2 leading-relaxed text-muted">{experience.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
