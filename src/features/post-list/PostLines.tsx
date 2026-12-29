import Link from 'next/link';
import type { PostMeta } from '@/entities/post';
export const PostLines = ({ posts, recent = false }: { posts: PostMeta[]; recent?: boolean }) => (
  <ul className="lines">
    {posts.map(({ slug, title, date, kind }) => {
      const time = <time dateTime={date}>{date.slice(recent ? 0 : 5).replaceAll('-', '.')}</time>;
      return (
        <li key={slug}>
          <Link href={'/posts/' + slug}>
            {recent && time}
            <b>{title}</b>
            <i>{kind}</i>
            {!recent && time}
          </Link>
        </li>
      );
    })}
  </ul>
);
