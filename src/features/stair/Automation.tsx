import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
export const Automation = () => (
  <React.Fragment>
    <article className="row work">
      <div>
        <h3>
          <Link href="/portfolio/blog-analyzer">다붓과 바이로</Link>
        </h3>
        <p>참고할 글을 찾고, 쓰고, 올리고, 댓글을 다는 일을 단계마다 만들어 하나로 이었어요.</p>
        <p className="small">
          글 번호를 못 받으면 다시 올리지 않고 카페에서 먼저 찾아봐요. 같은 상황을 재현했을 때 다섯 번
          올라가던 글이 한 번만 올라갔어요.
        </p>
        <p className="small">2025.08 ~</p>
        <Link className="go" href="/portfolio/blog-analyzer">
          다붓 자세히 보기
        </Link>
        <Link className="go" href="/portfolio/viro">
          바이로 자세히 보기
        </Link>
      </div>
      <figure>
        <div className="duo">
          <div className="shot fit-l">
            <Image
              loading="lazy"
              src="/img/dabut-sheet.webp"
              width="900"
              height="620"
              alt="다붓의 원고 미리보기"
            />
          </div>
          <div className="shot fit-l">
            <Image
              loading="lazy"
              src="/img/viro-order.webp"
              width="1500"
              height="613"
              style={{ objectPosition: 'left top' }}
              alt="바이로의 발행 순서 화면"
            />
          </div>
        </div>
        <figcaption>다붓이 쓴 원고와 바이로의 발행 순서예요.</figcaption>
      </figure>
    </article>
    <article className="row work">
      <div>
        <h3>
          <Link href="/portfolio/blog-cron-bot">노출지기</Link>
        </h3>
        <p>글이 네이버 검색에 나오는지, 몇 위인지 키워드마다 찾아서 시트에 적어 둬요.</p>
        <p className="small">한 곳이 실패해도 끝난 곳은 시트에 적고, 실패한 곳만 따로 알려요.</p>
        <p className="small">2025.11 ~</p>
        <Link className="go" href="/portfolio/blog-cron-bot">
          자세히 보기
        </Link>
      </div>
      <figure>
        <div className="shot">
          <Image loading="lazy" src="/img/exposure.webp" width="1280" height="800" alt="노출지기 소개 화면" />
        </div>
        <figcaption>노출지기 소개 화면이에요.</figcaption>
      </figure>
    </article>
  </React.Fragment>
);
