import fs from 'fs';
import path from 'path';
import { parse } from 'yaml';

type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
};

function parseFrontmatter(fileContent: string): { metadata: Metadata; content: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fileContent);
  if (!match) throw new Error('Missing frontmatter');
  return {
    metadata: parse(match[1]),
    content: fileContent.slice(match[0].length).trim(),
  };
}

export type BlogPost = {
  slug: string;
  metadata: Metadata;
  content: string;
};

// Del más reciente al más antiguo.
export function getBlogPosts({ locale }: { locale: string }): BlogPost[] {
  const dir = path.join(process.cwd(), 'content', locale);
  return fs
    .readdirSync(dir)
    .filter((file) => path.extname(file) === '.mdx')
    .map((file) => ({
      slug: path.basename(file, '.mdx'),
      ...parseFrontmatter(fs.readFileSync(path.join(dir, file), 'utf-8')),
    }))
    .sort((a, b) => Date.parse(b.metadata.publishedAt) - Date.parse(a.metadata.publishedAt));
}
