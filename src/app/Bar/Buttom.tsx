import Link from 'next/link';
import logo from '/public/image/메인/ButtomLogo.png';
import { navigation } from './navigation';
import './Buttom.css';

export default function Buttom() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <Link href="/" prefetch={false} aria-label="억조종합기계 홈">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo.src} width={logo.width} height={logo.height} loading="lazy" alt="억조종합기계(주)" />
          </Link>
          <nav aria-label="하단 메뉴">{navigation.map(item =>
            <Link key={item.href} href={item.href} prefetch={false}>{item.label}</Link>)}</nav>
        </div>
        <address>
          <span>억조종합기계(주)</span><span>대표자 정경숙</span><span>사업자등록번호 137-81-23207</span><br />
          <span>인천광역시 서구 원전로 8 (경서동 서부산업단지 내)</span><br />
          <a href="tel:032-578-3060">전화 032-578-3060</a><span>팩스 032-567-3067</span>
          <a href="mailto:ecgm3060@naver.com">ecgm3060@naver.com</a>
        </address>
        <small>© 2021 억조종합기계(주). All rights reserved.</small>
      </div>
    </footer>
  );
}
