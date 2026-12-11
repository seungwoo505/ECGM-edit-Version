'use client';

import { SizedCatalogImage, type CatalogPhoto } from '@/components/SizedCatalogImage';
import { CatalogPagination, useCatalogQuery } from '../catalogNavigation';
import { cardGrid } from '../catalogPresentation';

type Partner = { name: string; href: string; photo: CatalogPhoto };

export function PartnerList({ partners, initialPage }: { partners: Partner[][]; initialPage: number }) {
    const category = 'Cooperative_Company';
    const { page } = useCatalogQuery(category, partners.length, initialPage);
    const current = partners[page];
    return (
        <>
            <div className="catalog-list-head" tabIndex={-1}><p>협력사 <strong>{partners.reduce((sum, group) => sum + group.length, 0)}</strong></p></div>
            <ul className={cardGrid + ' catalog-partners'} aria-label="협력사 목록">
                {current.map(({ name, photo, href }, index) => (
                    <li key={name}><a className="catalog-card" href={href} target="_blank" rel="noreferrer">
                        <span className="catalog-card-media"><SizedCatalogImage photo={photo} alt=""
                            sizes="(max-width: 359px) calc(100vw - 70px), (max-width: 680px) calc(50vw - 60px), 260px"
                            preloadPhoto={page === 0 && index === 2}
                            loading={index === 2 ? 'eager' : 'lazy'} fetchPriority={index === 2 ? 'high' : undefined} /></span>
                        <span className="catalog-card-title">{name}<span aria-hidden="true">↗</span></span>
                    </a></li>
                ))}
            </ul>
            <CatalogPagination category={category} current={page} total={partners.length} />
        </>
    );
}
