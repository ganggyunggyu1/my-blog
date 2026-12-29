import { notFound } from 'next/navigation';
import { getPortfolioBySlug, getPortfolioSlugs, getAllPortfolios, Cover } from '@/entities/portfolio';
import { Article } from '@/widgets/article';
type Props = { params: Promise<{ slug: string }> };
const CAPTIONS: Record<string, string> = {
  'kiosk-card': '작업대에서 시험한 모습이에요.',
  canvas: '에이전트마다 색이 다르고, 오른쪽에 방금 한 일이 쌓여요.',
  nextcut: '4화 〈조문객〉의 장면들이에요.',
};
export const generateStaticParams = () => getPortfolioSlugs().map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => {
  const item = getPortfolioBySlug((await params).slug);
  return { title: item?.title + ' | 강경규', description: item?.description };
};
const PortfolioPage = async ({ params }: Props) => {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) notFound();
  const { title, description, period, role, tags, content, demo, github, cover } = item;
  const published = getAllPortfolios().filter(({ order, draft }) => order && !draft);
  const next = published[(published.findIndex((p) => p.slug === slug) + 1) % published.length];
  const meta = (
    <dl className="meta wide">
      <div>
        <dt>기간</dt>
        <dd>{period || '—'}</dd>
      </div>
      <div>
        <dt>한 일</dt>
        <dd>{role || '—'}</dd>
      </div>
      <div>
        <dt>기술</dt>
        <dd>{tags.join(', ') || '—'}</dd>
      </div>
      <div>
        <dt>보기</dt>
        <dd>
          {demo && (
            <a className="go" href={demo}>
              소개 화면
            </a>
          )}
          {github && (
            <a className="go" href={github}>
              GitHub
            </a>
          )}
          {!demo && !github && '—'}
        </dd>
      </div>
    </dl>
  );
  return (
    <Article portfolio title={title} subtitle={description} meta={meta} source={content} next={next}>
      {cover && (
        <figure>
          <Cover cover={cover} />
          <figcaption>{CAPTIONS[cover] ?? title + ' 화면이에요.'}</figcaption>
        </figure>
      )}
    </Article>
  );
};
export default PortfolioPage;
