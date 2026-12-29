import React from 'react';
export const NOCHUL = {
  id: 'nochul',
  label: '시트 한 장',
  name: '노출지기',
  about: (
    <div>
      <p>시트에 적힌 키워드를 네이버에서 찾아보고, 우리 글이 나오는지 같은 시트에 적어 둬요.</p>
      <p className="small">
        키워드 100개를 손으로 보면 200~300분, 노출지기로는 25~35분이에요. 작업 단계별로 계산한 값이에요.
      </p>
    </div>
  ),
  steps: (
    <React.Fragment>
      <section className="step">
        <h2>네이버에서 찾고</h2>
        <div className="body">
          <span className="eg">시트에 적힌 예시 키워드</span>
          <table className="kv">
            <tbody>
              <tr>
                <td>
                  <b>서면 맛집</b>
                </td>
              </tr>
              <tr>
                <td>
                  <b>해운대 회 맛집</b>
                </td>
              </tr>
              <tr>
                <td>
                  <b>동성로 파스타</b>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="step">
        <h2>우리 글을 골라내고</h2>
        <div className="body">
          우리 글이 나오는지, 몇 위인지 확인해요. 확인하지 못한 키워드는 따로 알려요.
        </div>
      </section>
      <section className="step end">
        <h2>시트에 적어 둬요</h2>
        <div className="body">
          <table className="kv">
            <thead>
              <tr>
                <th>키워드</th>
                <th>인기글</th>
                <th>스마트블록</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>서면 맛집</td>
                <td>
                  <b>노출</b>
                </td>
                <td>
                  <b>노출</b>
                </td>
              </tr>
              <tr>
                <td>해운대 회 맛집</td>
                <td>
                  <b>노출</b>
                </td>
                <td>미노출</td>
              </tr>
              <tr>
                <td>동성로 파스타</td>
                <td>미노출</td>
                <td>미노출</td>
              </tr>
            </tbody>
          </table>
          <span className="eg">예시 결과예요</span>
        </div>
      </section>
    </React.Fragment>
  ),
};
