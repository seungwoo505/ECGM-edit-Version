import Link from 'next/link';
import { CatalogImage } from '@/components/CatalogImage';
import { productCategories } from '../Bar/navigation';
import { pageMetadata } from '../siteMetadata';
import styles from './categories.module.css';

export const metadata = pageMetadata('제품 분류', '작업대, 열조리기기, 냉장기기, 세척기기 등 억조종합기계의 업소용 주방기기를 분류별로 확인하세요.');

const names = Object.fromEntries(productCategories);
const categories = [
    { slug: 'General_Equipment', items: '작업대 · 세정대', image: '/image/일반기기류/1조세정대1.png' },
    { slug: 'Heat_Cooker', items: '가스렌지 · 국솥', image: '/image/2-열조리기기류/가스회전식국솥1.png' },
    { slug: 'Refrigerating_Appliances', items: '냉동냉장고 · 냉장테이블', image: '/image/4-냉장기기류/2-냉동냉장고.png' },
    { slug: 'Cleaning_Equipment', items: '식기세척기', image: '/image/5-세척기기류/1-도어타입세척기.png' },
    { slug: 'Disinfection_Equipment', items: '전기식기소독고', image: '/image/6-소독기기류/전기식기소독고1.png' },
    { slug: 'Food_Processing_Equipment', items: '야채절단기', image: '/image/7-가공기기류/1-야채절단기HMV-200.png' },
    { slug: 'Distribution_Table__ConveyorSystem', items: '배식대', image: '/image/3-자율배식대일반배식대류/자율배식대1.png' },
    { slug: 'Cold_and_Hot_Water_Basin__Exhaust_hood', items: '냉온음수대 · 배기후드', image: '/image/8-취반기기&냉온음수대&배기후드/냉온음수대1.png' },
    { slug: 'Other_Equipment', items: '병원기기 · 기타 주방용품', image: '/image/기타기기/병원용밀폐형배선카.jpg' },
];

export default function ProductCategories() {
    return (
        <main id="main-content" className={styles.directory}>
            <h1 id="category-title">제품 분류</h1>
            <nav aria-labelledby="category-title">
                <ul className={styles.grid}>
                    {categories.map(({ slug, items, image }, index) => (
                        <li key={slug}>
                            <Link href={'/Introduction_to_Item/' + slug} prefetch={false} className={styles.card}>
                                <span className={styles.photo}>
                                    <CatalogImage image={image} alt="" kind="preview"
                                        sizes="(max-width: 639px) 72px, (max-width: 1199px) 84px, 100px"
                                        loading={index === 0 ? 'eager' : 'lazy'}
                                        preloadPhoto={index === 0} fetchPriority={index === 0 ? 'high' : undefined} />
                                </span>
                                <span className={styles.label}>
                                    <strong>{names[slug]}</strong>
                                    <span>{items}</span>
                                </span>
                                <span className={styles.arrow} aria-hidden="true">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </main>
    );
}
