'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SizedCatalogImage, type CatalogPhoto } from '@/components/SizedCatalogImage';
import styles from './information.module.css';

export type GalleryItem = CatalogPhoto & { label: string; space?: string; category?: string };

type Collection = { spaces: readonly string[]; featured: GalleryItem; cover: ReactNode };

const galleryColumns = [
    ['(max-width: 600px)', '50vw - 22px'],
    ['(max-width: 800px)', '(100vw - 104px) / 3'],
    ['(max-width: 1264px)', '25vw - 31px'],
    ['', '285px'],
];

function thumbnailSizes(document: GalleryItem) {
    return galleryColumns.map(([media, column]) => {
        // Document tiles have 14px padding and contain a portrait sheet.
        // Tell the preload scanner the painted width of the sheet inside the tile.
        const width = `min(calc((${column}) - 28px), calc(((${column}) * 1.075 - 28px) * ${(document.width / document.height).toFixed(4)}))`;
        return [media, width].filter(Boolean).join(' ');
    }).join(', ');
}

export function PhotoGallery({ items, pageSize, label, documentCategories, collection }: {
    items: GalleryItem[];
    pageSize: number;
    label: string;
    documentCategories?: readonly string[];
    collection?: Collection;
}) {
    const [page, setPage] = useState(0);
    const [filter, setFilter] = useState('전체');
    const [selected, setSelected] = useState<GalleryItem | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const opener = useRef<HTMLButtonElement | null>(null);
    const firstItem = useRef<HTMLButtonElement>(null);
    const options = documentCategories ?? collection?.spaces;
    const documents = Boolean(documentCategories);
    const filtered = filter === '전체' ? items : items.filter(item => (item.category ?? item.space) === filter);
    const pageCount = Math.ceil(filtered.length / pageSize);
    const current = filtered.slice(page * pageSize, (page + 1) * pageSize);

    useEffect(() => {
        if (selected && !dialog.current?.open) dialog.current?.showModal();
    }, [selected]);

    function show(item: GalleryItem, button: HTMLButtonElement) {
        opener.current = button;
        setSelected(item);
    }

    function close() {
        dialog.current?.close();
    }

    return (
        <>
            {collection &&
                <button type="button" className={styles.featuredPhoto} aria-label={collection.featured.label + ' 확대 보기'}
                    onClick={event => show(collection.featured, event.currentTarget)}>
                    {collection.cover}
                    <span className={styles.caption}>{collection.featured.label}</span>
                </button>}
            {options && <>
                <div className={documents ? styles.documentFilters : styles.spaceFilters} role="group"
                    aria-label={documents ? '문서 종류' : '공간별 시공사진'}>
                    {['전체', ...options].map(option => {
                        const count = documents && (option === '전체' ? items.length : items.filter(item => item.category === option).length);
                        return <button type="button" key={option} aria-pressed={filter === option} onClick={() => {
                            setFilter(option);
                            setPage(0);
                        }}>
                            {option}
                            {documents && <span className={styles.filterCount}>{count}<span className="sr-only">건</span></span>}
                        </button>;
                    })}
                </div>
                <span className="sr-only" role="status">
                    {filter} {documents ? `문서 ${filtered.length}건` : `사진 ${filtered.length}장`}
                </span>
            </>}
            <div className={`${styles.gallery} ${documents ? styles.documents : styles.installations}`}>
                {current.map((item, index) => (
                    <button key={item.image} type="button" ref={index === 0 ? firstItem : undefined}
                        aria-label={item.label + ' 확대 보기'} onClick={event => show(item, event.currentTarget)}>
                        <span className={styles.galleryImage}>
                            <SizedCatalogImage photo={item}
                                sizes={documents ? thumbnailSizes(item) : '(max-width: 600px) calc(50vw - 22px), (max-width: 1264px) calc((100vw - 104px) / 3), 387px'}
                                loading={documents && index < 4 ? 'eager' : 'lazy'}
                                preloadPhoto={documents && filter === '전체' && page === 0 && index === 0}
                                fetchPriority={documents && index === 0 ? 'high' : undefined} alt="" />
                        </span>
                        <span className={styles.caption}>{item.label}</span>
                    </button>
                ))}
            </div>
            {pageCount > 1 && <nav className={styles.pagination} aria-label={label + ' 페이지'}>
                {Array.from({ length: pageCount }, (_, index) => (
                    <button key={index} type="button" aria-label={`${index + 1}페이지`}
                        aria-current={page === index ? 'page' : undefined}
                        onClick={() => {
                            if (page === index) return;
                            setPage(index);
                            requestAnimationFrame(() => firstItem.current?.focus());
                        }}>
                        {index + 1}
                    </button>
                ))}
            </nav>}
            <dialog ref={dialog} className={styles.dialog} aria-labelledby="gallery-dialog-title"
                onClose={() => {
                    setSelected(null);
                    opener.current?.focus();
                }}
                onClick={event => {
                    if (event.target !== event.currentTarget) return;
                    const bounds = event.currentTarget.getBoundingClientRect();
                    if (event.clientX < bounds.left || event.clientX > bounds.right ||
                        event.clientY < bounds.top || event.clientY > bounds.bottom) close();
                }}>
                {selected && <>
                    <div className={styles.dialogHeader}>
                        <h2 id="gallery-dialog-title">{selected.label}</h2>
                        <button type="button" onClick={close}>닫기</button>
                    </div>
                    <div className={styles.dialogImage}>
                        <SizedCatalogImage photo={selected} alt={selected.label} sizes="(max-width: 952px) 94vw, 920px" kind="detail" />
                    </div>
                    <a className={styles.original} href={selected.image} target="_blank" rel="noreferrer">
                        {documents ? '인증서·수상 원본 열기' : '원본 사진 열기'} <span aria-hidden="true">↗</span>
                    </a>
                </>}
            </dialog>
        </>
    );
}
