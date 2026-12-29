import Link from 'next/link';
import { Stair, Works } from '@/features/stair';
import { getAllPosts } from '@/entities/post';
import { PostLines } from '@/features/post-list';
const Home = () => (
  <div className="wrap">
    <div className="intro">
      <h1>강경규</h1>
      <div>
        <p className="role">화면부터 서버까지 만드는 웹 개발자예요.</p>
        <p className="say">
          <span>키워드든 바코드든, </span>하나를 넣으면 끝까지 이어지게 만들어요.
        </p>
      </div>
    </div>
    <Stair />
    <Works />
    <section className="sec">
      <h2>다닌 곳</h2>
      <ul className="jobs">
        <li>
          <time>2025.08 ~ 2026.08</time>
          <b>대윤기획</b>
          <span>백엔드 개발자. 다붓과 바이로, 노출지기를 만들었어요.</span>
        </li>
        <li>
          <time>2025.03 ~ 2025.07</time>
          <b>코드클립</b>
          <span>개발부 대리. 하우스 헌터와 라스트리를 동료들과 만들었어요.</span>
        </li>
        <li>
          <time>2024.06 ~ 2024.12</time>
          <b>컬쳐커넥션</b>
          <span>기업부설연구소 연구원. 전시용 AR 도슨트와 웹 게임을 만들었어요.</span>
        </li>
      </ul>
    </section>
    <section className="sec">
      <h2>최근에 쓴 글</h2>
      <PostLines posts={getAllPosts().slice(0, 4)} recent />
      <Link className="go more" href="/posts">
        글 모두 보기
      </Link>
    </section>
  </div>
);
export default Home;
