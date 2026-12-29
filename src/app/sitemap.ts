import { getPostSlugs } from '@/entities/post';
import { getPortfolioSlugs } from '@/entities/portfolio';
export const dynamic = 'force-static';
const sitemap = () =>
  [
    '',
    '/portfolio',
    '/posts',
    ...getPortfolioSlugs().map((slug) => '/portfolio/' + slug),
    ...getPostSlugs().map((slug) => '/posts/' + slug),
  ].map((path) => ({ url: 'https://my-blog-ivory-nine.vercel.app' + path }));
export default sitemap;
