import { useLocale } from 'next-intl';
import { BlogPost } from 'app/db/blog';
import { formatDate } from 'app/lib/site';
import { Link } from 'i18n/navigation';

export default function PostList({ posts, headingLevel }: { posts: BlogPost[]; headingLevel: 'h2' | 'h3' }) {
  const locale = useLocale();
  const Heading = headingLevel;

  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map(({ slug, metadata }) => (
        <li key={slug} className="group relative grid gap-2 py-7 md:grid-cols-[12rem_1fr] md:gap-8">
          <time dateTime={metadata.publishedAt} className="text-sm leading-7 text-muted">
            {formatDate(metadata.publishedAt, locale)}
          </time>
          <div className="max-w-2xl">
            <Heading className="heading-3">
              <Link
                href={`/blog/${slug}`}
                className="decoration-accent decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
              >
                {metadata.title}
              </Link>
            </Heading>
            <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{metadata.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
