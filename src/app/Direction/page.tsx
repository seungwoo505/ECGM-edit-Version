import directions from '../../../public/image/소개바/오시는길.jpg';
import OfficeMap from './OfficeMap';
import { office } from './office';
import { pageMetadata } from '../siteMetadata';
import './direction.css';

export const metadata = pageMetadata('오시는 길', `${office.address}에 있는 억조종합기계의 주소, 연락처와 길찾기 정보를 확인하세요.`);

export default function Direction() {
    const clientId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;

    return (
        <main id="main-content" aria-labelledby="direction-title">
            <h1 id="direction-title" className="sr-only">오시는 길</h1>
            <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img id="minbar" src={directions.src} width={directions.width} height={directions.height}
                    loading="lazy" decoding="async" style={{ color: 'transparent', width: '100%', height: '100%' }} alt="" />
            </div>
            <address className="office-address">
                <strong>{office.name}</strong>
                <p>{office.address}</p>
                <p>전화 <a href={`tel:${office.phone}`}>{office.phone}</a> · 팩스 {office.fax}</p>
                <a href={office.mapUrl} target="_blank" rel="noreferrer">네이버 지도에서 길찾기</a>
            </address>
            {clientId && <OfficeMap clientId={clientId} />}
        </main>
    );
}
