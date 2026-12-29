'use client';
import Link from 'next/link';
import React from 'react';
import { Catalog } from '@/shared/ui/catalog';
import { Cover } from '@/entities/portfolio/Cover';
import type { PortfolioMeta } from '@/entities/portfolio';
const render = (items: PortfolioMeta[]) => {
  const small = items.filter((item) => !item.cover);
  return (
    <React.Fragment>
      {items.map(({ slug, cover, title, period, input, output, draft, description, tags }) => {
        if (!cover) return null;
        const label = (
          <React.Fragment>
            <span className="a">{input}</span>
            <span className="b">
              <span className="pen">{output}</span>
            </span>
          </React.Fragment>
        );
        return (
          <article key={slug} className="io">
            <div>
              <p className="name">
                {title}
                <span>{period}</span>
              </p>
              <h2 className="gg">
                {draft ? (
                  <span className="static">{label}</span>
                ) : (
                  <Link href={'/portfolio/' + slug}>{label}</Link>
                )}
              </h2>
              <p className="d">{description}</p>
              <p className="small">{tags.join(', ')}</p>
            </div>
            <Cover cover={cover} />
          </article>
        );
      })}
      {small.length > 0 && (
        <section className="tiny">
          <h2>작게 만든 것</h2>
          {small.map(({ slug, title, name, input, output, draft, demo, month, date }) => (
            <Link key={slug} href={draft && demo ? demo : '/portfolio/' + slug}>
              <b>{name || title}</b>
              <span>{input}</span>
              <span>{output}</span>
              <time>{month || date.slice(0, 7).replace('-', '.')}</time>
            </Link>
          ))}
        </section>
      )}
    </React.Fragment>
  );
};
export const PortfolioList = ({ items }: { items: PortfolioMeta[] }) => (
  <Catalog items={items} kinds={['자동화', 'AI', '웹과 앱', '현장', '게임']} label="이름이나 기술로 찾기">
    {render}
  </Catalog>
);
