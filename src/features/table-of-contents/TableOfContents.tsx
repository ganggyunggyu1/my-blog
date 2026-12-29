'use client';
import { useState, useEffect, useRef } from 'react';
export type Heading = { id: string; text: string };
export const TableOfContents = ({ items }: { items: Heading[] }) => {
  const ref = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const media = matchMedia('(min-width:821px)');
    const fit = () => {
      if (ref.current) ref.current.open = media.matches;
    };
    const headings = items.map(({ id }) => document.getElementById(id));
    const mark = () => {
      let index = 0;
      headings.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < 160) index = i;
      });
      setActive(index);
    };
    fit();
    mark();
    media.addEventListener('change', fit);
    window.addEventListener('scroll', mark, { passive: true });
    return () => {
      media.removeEventListener('change', fit);
      window.removeEventListener('scroll', mark);
    };
  }, [items]);
  return (
    <aside className="toc">
      {items.length > 0 && (
        <div>
          <details open ref={ref}>
            <summary>목차</summary>
            <b>목차</b>
            <nav aria-label="목차">
              {items.map(({ id, text }, i) => (
                <a key={id} href={'#' + id} aria-current={active === i ? 'true' : undefined}>
                  {text}
                </a>
              ))}
            </nav>
          </details>
        </div>
      )}
    </aside>
  );
};
