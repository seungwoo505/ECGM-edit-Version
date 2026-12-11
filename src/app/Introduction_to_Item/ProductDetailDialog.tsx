'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProductCard, ProductDetail } from './productData';
import { productPath } from './productRoutes';

type DetailContent = typeof import('./ProductDetailContent').ProductDetailContent;
type DetailState =
    | { status: 'loading' }
    | { status: 'failed' }
    | { status: 'loaded'; detail: ProductDetail; Content: DetailContent };

const detailCache = new Map<string, ProductDetail>();

async function loadDetail(href: string, id: string, signal: AbortSignal) {
    const cached = detailCache.get(href);
    if (cached) return cached;

    const response = await fetch(href + '/detail.json', { signal });
    if (!response.ok) throw new Error('제품 상세 요청 실패: ' + response.status);

    const detail: ProductDetail = await response.json();
    if (detail?.id !== id || !detail.gallery?.[0]) {
        throw new Error('잘못된 제품 상세 응답: ' + href);
    }
    if (!signal.aborted) detailCache.set(href, detail);
    return detail;
}

type Props = { product: ProductCard; pdfPage: number; category: string; onClose: () => void };

export function ProductDetailDialog({ product, pdfPage, category, onClose }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [state, setState] = useState<DetailState>({ status: 'loading' });
    const href = productPath(category, product.id);

    useEffect(() => {
        const element = dialog.current;
        if (!element) return;
        element.showModal();
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            element.close();
            document.body.style.overflow = overflow;
            document.getElementById('catalog-entry-' + product.id)?.focus({ preventScroll: true });
        };
    }, [product.id]);

    useEffect(() => {
        const request = new AbortController();
        void Promise.all([
            loadDetail(href, product.id, request.signal),
            import('./ProductDetailContent'),
        ]).then(([detail, { ProductDetailContent }]) => {
            if (!request.signal.aborted) {
                setState({ status: 'loaded', detail, Content: ProductDetailContent });
            }
        }, () => {
            if (request.signal.aborted) return;
            request.abort();
            setState({ status: 'failed' });
        });
        return () => request.abort();
    }, [href, product.id]);

    return (
        <dialog ref={dialog} className="catalog-dialog" aria-labelledby="catalog-detail-title"
            onCancel={event => { event.preventDefault(); onClose(); }}
            onClick={event => { if (event.target === dialog.current) onClose(); }}>
            <div className="catalog-dialog-surface">
                <div className="catalog-dialog-heading">
                    <h2 id="catalog-detail-title">{product.name}</h2>
                    <button type="button" aria-label="제품 상세 닫기" onClick={onClose} autoFocus>×</button>
                </div>
                {state.status === 'loading' && <p role="status" className="catalog-dialog-status">제품 상세를 불러오는 중입니다.</p>}
                {state.status === 'failed' && <p role="status" className="catalog-dialog-status">
                    <a className="catalog-doc" href={href}>제품 상세 페이지 열기 →</a>
                </p>}
                {state.status === 'loaded' && <state.Content product={state.detail} pdfPage={pdfPage} inDialog />}
            </div>
        </dialog>
    );
}
