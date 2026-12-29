import { getAllPortfolios } from '@/entities/portfolio';
import { PortfolioList } from '@/features/portfolio-list';
export const metadata = { title: '만든 것 | 강경규' };
const PortfolioPage = () => (
  <div className="wrap">
    <div className="head">
      <h1>만든 것</h1>
      <p>무엇을 넣으면 무엇이 나오는지로 적었어요.</p>
    </div>
    <PortfolioList
      items={getAllPortfolios().filter(({ slug }) => !['kinoton', 'image-setakgi'].includes(slug))}
    />
  </div>
);
export default PortfolioPage;
