'use client';
import Link from 'next/link';
import type { PostMeta } from '@/entities/post';
import { Cover } from '@/entities/portfolio/Cover';
import { Catalog } from '@/shared/ui/catalog';
import { PostLines } from './PostLines';
const render = (posts: PostMeta[]) => {
  const first = posts.find(({ slug }) => slug === 'web-bluetooth-hardware-control');
  const rest = posts.filter((post) => post !== first);
  const years = [...new Set(rest.map(({ date }) => date.slice(0, 4)))];
  return (
    <div>
      {first && (
        <Link className="first" href={'/posts/' + first.slug}>
          <Cover cover="kiosk-card" />
          <div>
            <b>{first.title}</b>
            <p>
              포토카드 키오스크를 만들 때 쓴 방법이에요. 앱을 깔지 않고 웹 화면에서 ESP32 보드에 신호를
              보내요.
            </p>
            <p className="small">
              {first.date.replaceAll('-', '.')}, {first.kind}
            </p>
          </div>
        </Link>
      )}
      {years.map((year) => (
        <section className="year" key={year}>
          <h2>{year}</h2>
          <PostLines posts={rest.filter(({ date }) => date.startsWith(year))} />
        </section>
      ))}
    </div>
  );
};
export const PostList = ({ posts }: { posts: PostMeta[] }) => (
  <Catalog kinds={['화면', '서버', 'AI', '하드웨어', '알고리즘']} items={posts} label="제목으로 찾기">
    {render}
  </Catalog>
);
