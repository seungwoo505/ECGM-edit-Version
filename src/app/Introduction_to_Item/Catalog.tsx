'use client';

import { useEffect } from 'react';
import { SizedCatalogImage } from '@/components/SizedCatalogImage';
import { cardGrid, cardSizes, catalogFile } from './catalogPresentation';
import type { ProductCard } from './productData';
import { ProductDetailDialog } from './ProductDetailDialog';
import { CatalogPagination, followCatalogLink, replaceCatalogLocation, useCatalogQuery } from './catalogNavigation';
import { categoryPath, productPath, productSlug } from './productRoutes';

type CatalogProps = {
    category: string;
    pages: ProductCard[][];
    initialPage?: number;
    pdfPage: number;
    legacy?: 'index' | 'page,index';
    preloadPhotoIndex?: number;
};

export function Catalog({ category, pages, initialPage = 0, pdfPage, legacy, preloadPhotoIndex }: CatalogProps) {
    const { page, itemId, slug } = useCatalogQuery(category, pages.length, initialPage);
    const matchesItem = (product: ProductCard) => slug ? productSlug(product.id) === slug : product.id === itemId;
    const selectedPage = slug || itemId ? pages.findIndex(group => group.some(matchesItem)) : -1;
    const currentPage = selectedPage >= 0 ? selectedPage : page;
    const priorityIndex = currentPage === 0 ? preloadPhotoIndex ?? 0 : 0;
    const products = pages[currentPage];
    const selected = selectedPage >= 0 ? products.find(matchesItem) : undefined;

    useEffect(() => {
        if (selected || !window.location.hash) return;
        const product = products.find(item => window.location.hash === '#catalog-entry-' + encodeURIComponent(item.id));
        const entry = product && document.getElementById('catalog-entry-' + product.id);
        if (entry) {
            entry.focus({ preventScroll: true });
            entry.scrollIntoView({ block: 'center' });
        }
    }, [products, selected]);

    useEffect(() => {
        if (!legacy || new URLSearchParams(window.location.search).has('item')) return;
        let saved: string | null;
        try {
            saved = window.localStorage.getItem('number');
            if (saved === null) return;
            window.localStorage.removeItem('number');
        } catch {
            // Legacy handoffs are optional when browser storage is unavailable.
            return;
        }
        const pattern = legacy === 'index' ? /^\d+$/ : /^\d+,\d+$/;
        if (!pattern.test(saved)) return;
        const [pageIndex, itemIndex] = legacy === 'index' ? [0, Number(saved)] : saved.split(',').map(Number);
        const product = pages[pageIndex]?.[itemIndex];
        if (product) {
            replaceCatalogLocation(productPath(category, product.id));
        }
    }, [category, legacy, pages]);

    function close() {
        if (window.history.state?.catalogDialog === window.location.pathname) {
            window.history.back();
        } else {
            replaceCatalogLocation(categoryPath(category, currentPage));
        }
    }

    return (
        <>
            <div className="catalog-list-head" tabIndex={-1}>
                <p>전체 제품 <strong>{pages.reduce((sum, group) => sum + group.length, 0)}</strong></p>
                <a className="catalog-doc" href={catalogFile + '#page=' + pdfPage} target="_blank" rel="noreferrer">카탈로그 보기 ↗</a>
            </div>
            <ul className={cardGrid} aria-label="제품 목록">
                {products.map((product, index) => {
                    const specsId = `catalog-specs-${currentPage + 1}-${index + 1}`;
                    return (
                        <li key={product.id}>
                            <a className="catalog-card group" id={'catalog-entry-' + product.id} href={productPath(category, product.id)}
                                aria-label={product.id + ' 상세 보기'} aria-describedby={specsId}
                                aria-haspopup="dialog" onClick={event => followCatalogLink(event, true)}>
                                <span className="catalog-card-media aspect-square">
                                    <SizedCatalogImage photo={product.photo} alt="" sizes={cardSizes}
                                        preloadPhoto={currentPage === 0 && index === preloadPhotoIndex}
                                        loading={index === 0 || index === priorityIndex ? 'eager' : 'lazy'}
                                        fetchPriority={index === priorityIndex ? 'high' : undefined} />
                                </span>
                                <span className="catalog-card-title">{product.name}<span aria-hidden="true">→</span></span>
                                <dl className="catalog-card-specs" id={specsId}>
                                    {product.cardSpecs.map(([label, value]) => (
                                        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                                    ))}
                                </dl>
                            </a>
                        </li>
                    );
                })}
            </ul>
            <CatalogPagination category={category} current={currentPage} total={pages.length} />
            {selected && <ProductDetailDialog key={productPath(category, selected.id)} product={selected}
                pdfPage={pdfPage} category={category} onClose={close} />}
        </>
    );
}
