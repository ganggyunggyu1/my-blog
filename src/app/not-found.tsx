'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
const NotFound = () => {
  const [path, setPath] = useState('');
  useEffect(() => {
    try {
      setPath(decodeURI(location.pathname));
    } catch {
      setPath(location.pathname);
    }
  }, []);
  return (
    <div className="wrap lost">
      <h1>여기에는 아무것도 없어요.</h1>
      <div className="stair">
        <div className="in">
          <p className="small">넣은 주소</p>
          <b>{path}</b>
        </div>
        <div className="run play">
          <section className="step">
            <h2>글에서 찾고</h2>
            <div className="body">없었어요. 지웠거나 주소를 바꿨을 수 있어요.</div>
          </section>
          <section className="step">
            <h2>만든 것에서도 찾고</h2>
            <div className="body">여기에도 없었어요.</div>
          </section>
          <section className="step end">
            <h2>빈칸이에요</h2>
          </section>
        </div>
      </div>
      <div className="links">
        <Link className="go" href="/">
          처음으로
        </Link>
        <Link className="go" href="/portfolio">
          만든 것 보기
        </Link>
        <Link className="go" href="/posts">
          글 보기
        </Link>
      </div>
    </div>
  );
};
export default NotFound;
