import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { PostMeta, Post } from '../model/post.types';
import { calculateReadingTime, calculateContentLength } from '@/shared/lib/content-utils';

const postsDirectory = path.join(process.cwd(), 'src/content/posts');

/** 프런트매터에 `draft: true`가 있으면 목록에도 주소에도 나오지 않는다. */
const getPublishedFileNames = (): string[] => {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs.readdirSync(postsDirectory).filter((fileName) => {
    if (!fileName.endsWith('.mdx')) {
      return false;
    }

    const fullPath = path.join(postsDirectory, fileName);
    return matter(fs.readFileSync(fullPath, 'utf8')).data.draft !== true;
  });
};

export const getAllPosts = (): PostMeta[] => {
  const posts = getPublishedFileNames().map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const readingTime = calculateReadingTime(content);
    const contentLength = calculateContentLength(content);

    return {
      slug,
      title: data.title || slug,
      date: new Date(data.date).toISOString().slice(0, 10),
      kind: data.kind || '화면',
      tags: data.tags || [],
      excerpt: data.excerpt || '',
      readingTime,
      contentLength,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
};

export const getPostBySlug = (slug: string): Post | null => {
  if (!getPostSlugs().includes(slug)) return null;
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const readingTime = calculateReadingTime(content);
    const contentLength = calculateContentLength(content);

    return {
      slug,
      title: data.title || slug,
      date: new Date(data.date).toISOString().slice(0, 10),
      kind: data.kind || '화면',
      tags: data.tags || [],
      excerpt: data.excerpt || '',
      readingTime,
      contentLength,
      content,
    };
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`Failed to load post: ${slug}`, error);
    }
    return null;
  }
};

export const getPostSlugs = (): string[] =>
  getPublishedFileNames().map((fileName) => fileName.replace(/\.mdx$/, ''));
