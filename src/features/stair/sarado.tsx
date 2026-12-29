import React from 'react';
import Image from 'next/image';
export const SARADO = {
  id: 'sarado',
  label: '말 한마디',
  name: '사라도령',
  about: (
    <div>
      <p>제주 설화 속 인물과 말로 이야기하는 웹이에요. 시작 단추를 한 번만 누르면 대화가 이어져요.</p>
      <p className="small">서천꽃밭 행사에서 쓰였어요.</p>
    </div>
  ),
  steps: (
    <React.Fragment>
      <section className="step">
        <h2>듣고</h2>
        <div className="body">
          <Image
            loading="lazy"
            src="/img/sarado-listen-close.webp"
            width="560"
            height="400"
            alt="듣고 있어요라고 적힌 사라도령 화면"
          />
        </div>
      </section>
      <section className="step">
        <h2>답을 고르고</h2>
        <div className="body">빈 답이나 검사 문구가 오면 버리고, 정해 둔 다음 모델에 다시 물어요.</div>
      </section>
      <section className="step end">
        <h2>목소리로 답해요</h2>
        <div className="body">
          “서천꽃밭은 제주 신화에 나오는 신성한 꽃밭이야.”
          <Image
            loading="lazy"
            src="/img/sarado-talk-close.webp"
            width="860"
            height="560"
            alt="이야기하고 있는 사라도령"
          />
        </div>
      </section>
    </React.Fragment>
  ),
};
