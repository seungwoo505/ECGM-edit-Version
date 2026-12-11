import './globals.css';
import Top from './Bar/Top';
import Buttom from './Bar/Buttom';
import { pageMetadata } from './siteMetadata';

export const metadata = pageMetadata(
  '업소용 주방기기',
  '억조종합기계는 업소용 주방과 단체급식에 필요한 장비를 설계하고 생산합니다. 제품과 주방 시공 사례를 확인하세요.',
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>
        <Top/>
        <div id="site-content" tabIndex={-1}>{children}</div>
        <Buttom/>
      </body>
    </html>
  );
}
