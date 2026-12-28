import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/app/provider';
import { cn } from '@/shared';
import { Header } from '@/widgets/header';
import { ScrollToTop } from '@/shared/ui/scroll-to-top';

export const metadata: Metadata = {
  title: 'gnggnggyu_log',
  description:
    '프론트엔드 개발자 강경규의 기술 블로그입니다. Next.js, React, TypeScript를 활용한 개발 경험을 공유합니다.',
  authors: [{ name: '강경규' }],
  keywords: [
    '강경규',
    '프론트엔드',
    'React',
    'Next.js',
    'TypeScript',
    '개발 블로그',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={cn('antialiased')}>
        <AppProvider>
          <Header />
          <main className={cn('max-w-5xl', 'mx-auto', 'px-4', 'py-8')}>
            {children}
          </main>
          <ScrollToTop />
        </AppProvider>
      </body>
    </html>
  );
}
