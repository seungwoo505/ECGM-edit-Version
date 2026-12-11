import Link from 'next/link';
import { CatalogImage } from '@/components/CatalogImage';
import styles from '../_components/information.module.css';
import { pageMetadata } from '../../siteMetadata';

export const metadata = pageMetadata('인사말', '주방 기획부터 설계, 생산, 시공과 사후관리까지 제공하는 억조종합기계의 인사말을 확인하세요.');

export default function Greeting() {
    return (
        <article className={styles.letter}>
            <div className={styles.copy}>
                <h2>앞서가는 기술, 최상의 품질,<br />신뢰받는 기업</h2>
                <p>억조종합기계(주)를 변함없이 사랑해 주시고 격려해 주신 고객 여러분께 진심으로 깊은 감사를 드립니다.</p>
                <p>저희 억조종합기계(주)는 “앞선신용, 앞선기술, 세계속의 기술창조”의 슬로건 아래 60년 역사를 기반으로 고객이 원하는 최고의 품질의 주방기구를 꾸준히 생산해 온 전통 있는 기술력과 최고의 역사를 자랑하는 기업입니다.</p>
                <p>ISO 9001 국제품질경영인증 시스템 및 주방기구 생산에 필요한 각종 인허가와 인증을 획득하였으며, 주방의 기획, 설계, 생산, 설비시공, 사후관리 및 주방에 필요한 전문화되고 다양한 서비스를 제공하고 있습니다.</p>
                <p>고객만족 실현을 위해 최적의 주방컨설팅 및 최상의 주방설계를 제공해 드리고 실질적이고 전문성 있는 제품을 납품할 수 있도록 최선을 다하는 기업이 되겠습니다.</p>
                <p>저희는 고객의 요구를 충족시키기 위하여 신제품 개발 및 고품질화를 지속적으로 추진하여 더욱 신뢰받는 기업으로 성장하기 위하여 최선의 노력을 다하겠습니다.</p>
                <p>앞으로도 더욱 뜨거운 관심과 격려 및 지도편달 부탁드립니다. 감사합니다.</p>
                <p className={styles.signature}>억조종합기계(주) 임직원 일동</p>
            </div>
            <figure className={styles.letterPhoto}>
                <CatalogImage image="/image/시공사진/시공사진11.jpg" alt="스테인리스 배식대와 주방 설비 시공 현장" sizes="(max-width: 760px) 100vw, 40vw" kind="detail" />
                <figcaption><Link href="/Performance/ConstructionPhotos">시공사진 전체 보기 <span aria-hidden="true">↗</span></Link></figcaption>
            </figure>
        </article>
    );
}
