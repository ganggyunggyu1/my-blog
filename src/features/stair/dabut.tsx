import React from 'react';
import Image from 'next/image';
export const DABUT = {
  id: 'dabut',
  label: '키워드 하나',
  name: '다붓과 바이로',
  about: (
    <div>
      <p>마케팅팀이 키워드를 넣으면 다붓이 글과 댓글, 답글을 쓰고 바이로가 네이버 카페에 차례로 올렸어요.</p>
      <p className="small">2026년 3월부터 7월까지 키워드 1,530개로 댓글과 답글 20,472개를 달았어요.</p>
    </div>
  ),
  steps: (
    <React.Fragment>
      <section className="step">
        <h2>글이 써지고</h2>
        <div className="body">
          <span className="post">점심 한 끼를 찾는다면, 서면 골목으로.</span>
          <span className="eg">예시 키워드 ‘서면 맛집’</span>
          <Image
            loading="lazy"
            className="bare"
            src="/img/dabut-sheet.webp"
            width="900"
            height="620"
            alt="다붓이 쓴 예시 원고. 점심 한 끼를 찾는다면, 서면 골목으로."
          />
        </div>
      </section>
      <section className="step">
        <h2>댓글이 달리고</h2>
        <div className="body">
          <span className="talk">
            <span className="who">30대 직장인</span>주차할 곳도 알려 주세요.
          </span>
          <span className="talk">
            <span className="who">자취생</span>저도 궁금했어요.
          </span>
        </div>
      </section>
      <section className="step end">
        <h2>답글까지 이어져요</h2>
        <div className="body">
          <span className="who">글쓴이</span>
          <strong>주차장 두 곳을 본문에 적어 뒀어요.</strong>
          <span className="eg">댓글과 답글은 예시예요</span>
        </div>
      </section>
    </React.Fragment>
  ),
};
