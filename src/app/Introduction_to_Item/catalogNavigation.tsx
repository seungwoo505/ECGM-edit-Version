'use client';

import { useSyncExternalStore } from 'react';
import type { MouseEvent } from 'react';
import { categoryPath } from './productRoutes';

const navigationEvent = 'ecgm-catalog-navigation';

function subscribe(notify: () => void) {
    window.addEventListener('popstate', notify);
    window.addEventListener(navigationEvent, notify);
    return () => {
        window.removeEventListener('popstate', notify);
        window.removeEventListener(navigationEvent, notify);
    };
}

const readLocation = () => window.location.pathname + window.location.search;

export function replaceCatalogLocation(href: string) {
    window.history.replaceState({}, '', href);
    window.dispatchEvent(new Event(navigationEvent));
}

export function followCatalogLink(event: MouseEvent<HTMLAnchorElement>, dialog = false) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
    event.preventDefault();
    const url = new URL(event.currentTarget.href);
    if (url.href === window.location.href) return false;
    window.history.pushState(dialog ? { catalogDialog: url.pathname } : {}, '', url);
    window.dispatchEvent(new Event(navigationEvent));
    return true;
}

export function useCatalogQuery(category: string, totalPages: number, initialPage = 0) {
    const location = useSyncExternalStore(subscribe, readLocation, () => categoryPath(category, initialPage));
    const [pathname, query] = location.split('?');
    const params = new URLSearchParams(query);
    const pathPage = pathname.match(/\/page\/(\d+)(?:\.html)?\/?$/)?.[1];
    const requested = Number(pathPage ?? params.get('page') ?? 1);
    return {
        page: Number.isInteger(requested) && requested >= 1 && requested <= totalPages ? requested - 1 : 0,
        itemId: params.get('item'),
        slug: pathname.split('/products/')[1],
    };
}

export function CatalogPagination({ category, current, total }: { category: string; current: number; total: number }) {
    if (total <= 1) return null;
    return (
        <nav aria-label="목록 페이지" className="catalog-pagination">
            {Array.from({ length: total }, (_, index) => (
                <a key={index} href={categoryPath(category, index)} aria-label={String(index + 1) + '페이지'}
                    aria-current={index === current ? 'page' : undefined}
                    onClick={event => {
                        if (followCatalogLink(event)) {
                            const listStart = event.currentTarget.closest('.catalog-content')?.querySelector<HTMLElement>('.catalog-list-head');
                            listStart?.focus({ preventScroll: true });
                            listStart?.scrollIntoView({ block: 'start' });
                        }
                    }}>{index + 1}</a>
            ))}
        </nav>
    );
}
