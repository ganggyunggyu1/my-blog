import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { AppProvider } from '@/app/provider';
import { Header } from '@/widgets/header';
import { SocialLinks } from '@/features/social-links';
import { cn } from '@/shared';
const plex = localFont({
  variable: '--plex',
  src: [
    { path: './fonts/plex-kr-400.woff2', weight: '400' },
    { path: './fonts/plex-kr-500.woff2', weight: '500' },
    { path: './fonts/plex-kr-600.woff2', weight: '600' },
  ],
});
const mono = localFont({
  variable: '--mono',
  src: './fonts/d2coding-400.woff2',
  weight: '400',
  preload: false,
});
const title = '강경규, 웹 개발자';
const description =
  '키워드든 바코드든, 하나를 넣으면 끝까지 이어지게 만들어요. 다붓과 바이로, 노출지기, 포토카드 키오스크, 사라도령을 만든 강경규입니다.';
export const metadata: Metadata = {
  metadataBase: new URL('https://my-blog-ivory-nine.vercel.app'),
  title,
  description,
  openGraph: { images: [{ url: '/img/og.png', width: 1200, height: 630 }] },
};
const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="ko" suppressHydrationWarning>
    <body className={cn(plex.variable, mono.variable)}>
      <AppProvider>
        <a className="skip" href="#main">
          본문으로 가기
        </a>
        <Header />
        <main id="main">{children}</main>
        <SocialLinks />
      </AppProvider>
    </body>
  </html>
);
export default RootLayout;
