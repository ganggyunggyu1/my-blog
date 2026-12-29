'use client';
import { useState, useEffect } from 'react';
type Item = {
  kind?: string;
  title: string;
  tags: string[];
  input?: string;
  output?: string;
  description?: string;
  name?: string;
};
type Props<T> = { items: T[]; kinds: string[]; label: string; children: (items: T[]) => React.ReactNode };
export const Catalog = <T extends Item>({ items, kinds, label, children }: Props<T>) => {
  const [kind, setKind] = useState('전체');
  const [query, setQuery] = useState('');
  useEffect(() => setQuery(new URLSearchParams(location.search).get('q') || ''), []);
  const reset = () => {
    setQuery('');
    setKind('전체');
  };
  const search = (event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const matches = items.filter(
    (item) =>
      (kind === '전체' || item.kind?.split('|').includes(kind)) &&
      [item.title, item.name, item.input, item.output, item.description, ...item.tags]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div>
      <div className="bar">
        <div className="tabs" role="group" aria-label="갈래">
          {['전체', ...kinds].map((name) => {
            const select = () => setKind(name);
            return (
              <button key={name} type="button" onClick={select} aria-pressed={kind === name}>
                {name}
              </button>
            );
          })}
        </div>
        <input
          className="find"
          type="search"
          placeholder={label}
          aria-label={label}
          value={query}
          onChange={search}
        />
      </div>
      {matches.length ? (
        children(matches)
      ) : (
        <div className="none" role="status">
          <b>찾는 것이 없어요.</b>
          <p className="small">다른 말로 찾거나 전체를 다시 볼 수 있어요.</p>
          <button className="go" onClick={reset}>
            전체 보기
          </button>
        </div>
      )}
    </div>
  );
};
