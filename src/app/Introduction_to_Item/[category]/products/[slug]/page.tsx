import { notFound } from 'next/navigation';
import Link from 'next/link';
import { productCategories } from '../../../../Bar/navigation';
import { categories, findCategoryProduct, prepareProductDetail, productStaticParams } from '../../../categoryData';
import { productMetadata } from '../../../catalogMetadata';
import { ProductDetailContent } from '../../../ProductDetailContent';
import { CanonicalProductAddress } from './CanonicalProductAddress';
import { categoryPath } from '../../../productRoutes';
import styles from './product.module.css';

type Params = { category: string; slug: string };

export const dynamicParams = false;
export function generateStaticParams() {
    return productStaticParams();
}

function findProduct({ category, slug }: Params) {
    const entry = findCategoryProduct(category, slug);
    if (!entry) notFound();
    return entry;
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
    const { product } = findProduct(await params);
    return productMetadata(product);
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
    const route = await params;
    const { product, page } = findProduct(route);
    const label = productCategories.find(([key]) => key === route.category)?.[1];
    const list = categoryPath(route.category, page) + '#catalog-entry-' + encodeURIComponent(product.id);
    const detail = categoryPath(route.category) + '/products/' + route.slug;
    return (
        <main id="main-content" className={`catalog-shell ${styles.page}`}>
            <CanonicalProductAddress path={detail} />
            <header className={styles.heading}>
                <nav aria-label="현재 위치">
                    <Link href="/Introduction_to_Item" prefetch={false}>제품소개</Link><span aria-hidden="true">/</span>
                    <Link href={list} prefetch={false}>{label} 목록</Link>
                </nav>
                <h1>{product.name}</h1>
            </header>
            <ProductDetailContent product={prepareProductDetail(product)} pdfPage={categories[route.category].pdfPage} priorityPhoto sectionHeading="h2" />
        </main>
    );
}
