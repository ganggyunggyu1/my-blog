'use client';
import { usePathname } from 'next/navigation';
const GITHUB = <a href="https://github.com/ganggyunggyu1">GitHub</a>;
const LINKEDIN = <a href="https://www.linkedin.com/in/gyunggyugang">LinkedIn</a>;
const EMAIL = 'ganggyunggyu@gmail.com';
export const SocialLinks = () =>
  usePathname() === '/' ? (
    <footer className="close">
      <div className="wrap">
        <h2>여기까지 보셨다면, 메일 주세요.</h2>
        <a className="mail" href={'mailto:' + EMAIL}>
          {EMAIL}
        </a>
        <ul>
          <li>{GITHUB}</li>
          <li>{LINKEDIN}</li>
        </ul>
      </div>
    </footer>
  ) : (
    <footer className="foot">
      <div className="wrap">
        <b>강경규</b>
        <a href={'mailto:' + EMAIL}>{EMAIL}</a>
        {GITHUB}
        {LINKEDIN}
      </div>
    </footer>
  );
