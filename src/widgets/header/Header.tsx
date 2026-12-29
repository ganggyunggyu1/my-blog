'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/shared/ui/theme-toggle';
export const Header = () => {
  const path = usePathname();
  return (
    <div className="wrap">
      <header className="top">
        <Link className="me" href="/">
          <svg className="mark" viewBox="0 0 30 30" aria-hidden="true">
            <path d="M0 2.5H8.5V9.5H15.5V16.5H22.5V21" />
            <rect x="17.75" y="20" width="9.5" height="9" />
          </svg>
          강경규
        </Link>
        <nav aria-label="메뉴">
          <Link href="/portfolio" aria-current={path.startsWith('/portfolio') ? 'page' : undefined}>
            만든 것
          </Link>
          <Link href="/posts" aria-current={path.startsWith('/posts') ? 'page' : undefined}>
            글
          </Link>
          <a href="mailto:ganggyunggyu@gmail.com">메일</a>
          <ThemeToggle />
        </nav>
      </header>
    </div>
  );
};
