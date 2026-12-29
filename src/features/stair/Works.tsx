import { Automation } from './Automation';
import Link from 'next/link';
import Image from 'next/image';
export const Works = () => (
  <section className="sec">
    <h2>만든 것</h2>
    <Automation />
    <article className="row work">
      <div>
        <h3>
          <Link href="/portfolio/photo-card-kiosk">포토카드 키오스크</Link>
        </h3>
        <p>쿠폰 바코드를 태블릿에 비추면 옆의 배출기에서 진짜 포토카드가 나와요.</p>
        <p className="small">
          ESP32 보드가 릴레이로 배출기 단추를 대신 눌러요. 블루투스가 끊기면 1초 간격으로 세 번까지 다시
          붙어요.
        </p>
        <p className="small">2025.11 ~ 2026.01, 외주</p>
        <Link className="go" href="/portfolio/photo-card-kiosk">
          자세히 보기
        </Link>
      </div>
      <figure>
        <div className="shot photo lead-shot">
          <Image
            loading="lazy"
            src="/img/kiosk-bench.webp"
            width="1080"
            height="810"
            style={{ objectPosition: '50% 62%' }}
            alt="작업대 위의 배출기, 점퍼선, 인두와 포토카드"
          />
        </div>
        <figcaption>작업대에서 시험하던 날이에요.</figcaption>
      </figure>
    </article>
    <article className="row work">
      <div>
        <h3>
          <Link href="/portfolio/sara-chat-bot">사라도령</Link>
        </h3>
        <p>사라도령에게 말을 걸면 목소리로 답해요. 답하는 동안에는 마이크가 꺼지고, 끝나면 다시 들어요.</p>
        <p className="small">데스크톱과 휴대폰 화면에서 E2E 테스트 140개를 통과했어요.</p>
        <p className="small">2026.09 ~ 2026.10, 외주</p>
        <Link className="go" href="/portfolio/sara-chat-bot">
          자세히 보기
        </Link>
      </div>
      <figure>
        <div className="shot lead-shot">
          <Image
            loading="lazy"
            src="/img/sarado-talk.webp"
            width="1500"
            height="1087"
            style={{ objectPosition: '50% 8%' }}
            alt="사라도령이 서천꽃밭을 설명하는 화면"
          />
        </div>
      </figure>
    </article>
    <div className="pair">
      <article className="work">
        <div className="shot">
          <Image
            loading="lazy"
            src="/img/house-map.webp"
            width="1280"
            height="800"
            alt="하우스 헌터 지도 화면"
          />
        </div>
        <h3>하우스 헌터</h3>
        <p>지도를 옮기면 그 동네의 빈집과 빈 땅이 나와요.</p>
        <p className="small">
          2025.03 ~ 2025.07 코드클립, 2026.12에 개인 작업으로 다시 만들었어요.
        </p>
        <Link className="go" href="/portfolio/house-hunter">
          자세히 보기
        </Link>
      </article>
      <article className="work">
        <div className="shot">
          <Image
            loading="lazy"
            src="/img/lastly.webp"
            width={1128}
            height={780}
            alt="라스트리 매장 목록과 상품 선택, 결제 화면"
          />
        </div>
        <h3>라스트리</h3>
        <p>문 닫기 전에 남은 음식을 예약하는 서비스예요.</p>
        <p className="small">2025.05 ~ 2025.07 코드클립</p>
        <Link className="go" href="/portfolio/lastly">
          자세히 보기
        </Link>
      </article>
    </div>
    <Link className="go more" href="/portfolio">
      만든 것 모두 보기
    </Link>
  </section>
);
