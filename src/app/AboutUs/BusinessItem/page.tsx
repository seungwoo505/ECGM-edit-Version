import Link from 'next/link';
import styles from '../_components/information.module.css';
import { pageMetadata } from '../../siteMetadata';

export const metadata = pageMetadata('영업종목', '조리기기, 세척기기와 HACCP 기기 등 취급 품목 및 호텔, 병원, 교육기관 등 납품 분야를 확인하세요.');

const equipment = ['조리 및 작업기기류', '가스기기류', '세척기기류', '취반기기류', '전기기기류', '운반기기류', '수입기기류', 'HACCP 기기류', '병원용 의료기구 및 비품류', '스테인리스 제품 일체'];
const sectors = ['호텔', '병원', '교육기관', '공공기관', '식당', '베이커리·카페', '기업', '기타'];

export default function BusinessItem() {
    return (
        <div className={styles.columns}>
            <section>
                <h2>취급 품목</h2>
                <ul className={styles.itemList}>{equipment.map(name => <li key={name}>{name}</li>)}</ul>
                <Link className={styles.textLink} href="/Introduction_to_Item" prefetch={false}>제품소개 <span aria-hidden="true">→</span></Link>
            </section>
            <section>
                <h2>납품 분야</h2>
                <ul className={styles.itemList}>{sectors.map(name => <li key={name}>{name}</li>)}</ul>
                <Link className={styles.textLink} href="/Performance/MajorClient">거래처 보기 <span aria-hidden="true">→</span></Link>
            </section>
        </div>
    );
}
