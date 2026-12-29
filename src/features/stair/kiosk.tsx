import React from 'react';
import Image from 'next/image';
export const KIOSK = {
  id: 'kiosk',
  label: '쿠폰 바코드',
  name: '포토카드 키오스크',
  about: (
    <div>
      <p>보드 배선부터 펌웨어, 태블릿 화면, 서버까지 혼자 만든 키오스크예요.</p>
      <p className="small">제주 현장 행사는 오류 없이 마쳤어요.</p>
    </div>
  ),
  steps: (
    <React.Fragment>
      <section className="step">
        <h2>태블릿이 읽고</h2>
        <div className="body">
          <Image
            loading="lazy"
            src="/img/kiosk-screen.webp"
            width="1448"
            height="956"
            alt="예시 쿠폰의 바코드를 읽는 태블릿 화면"
          />
        </div>
      </section>
      <section className="step">
        <h2>서버가 확인하고</h2>
        <div className="body">
          안 쓴 쿠폰을 찾는 동시에 사용 처리해요. 같은 쿠폰으로 요청이 몰려도 하나만 통과해요.
        </div>
      </section>
      <section className="step end">
        <h2>카드가 나와요</h2>
        <div className="body">
          <Image
            loading="lazy"
            src="/img/kiosk-card.webp"
            width="1080"
            height="810"
            alt="작업대 위 카드 배출기와 배출된 포토카드"
          />
        </div>
      </section>
    </React.Fragment>
  ),
};
