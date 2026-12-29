import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Portfolio, PortfolioMeta } from '../model/portfolio.types';
import { calculateReadingTime, calculateContentLength } from '@/shared/lib/content-utils';
const DIRECTORY = path.join(process.cwd(), 'src/content/portfolios');
const load = (slug: string): Portfolio => {
  const { data, content } = matter(fs.readFileSync(path.join(DIRECTORY, slug + '.mdx'), 'utf8'));
  return {
    ...data,
    slug,
    title: data.title || slug,
    description: data.description || '',
    tags: data.tags || [],
    date: data.date ? new Date(data.date).toISOString() : '',
    content,
    readingTime: calculateReadingTime(content),
    contentLength: calculateContentLength(content),
  };
};
export const getAllPortfolios = (): PortfolioMeta[] =>
  fs
    .readdirSync(DIRECTORY)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const { content, ...meta } = load(file.slice(0, -4));
      void content;
      return meta;
    })
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
export const getPortfolioSlugs = () =>
  getAllPortfolios()
    .filter((item) => !item.draft)
    .map(({ slug }) => slug);
export const getPortfolioBySlug = (slug: string) => (getPortfolioSlugs().includes(slug) ? load(slug) : null);
