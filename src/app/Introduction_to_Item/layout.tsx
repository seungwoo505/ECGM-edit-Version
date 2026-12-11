'use client';

import Link from 'next/link';
import { useSelectedLayoutSegments } from 'next/navigation';
import { productCategories } from '../Bar/navigation';
import './Introduction_to_Item.css';

export default function IntroductionToItem({ children }: { children: React.ReactNode }) {
    const [category, child] = useSelectedLayoutSegments();
    const current = (!child || child === 'page') && productCategories.find(([slug]) => slug === category);
    if (!current) return children;
    const links = productCategories.map(([slug, label]) => (
        <Link key={slug} prefetch={false} href={'/Introduction_to_Item/' + slug}
            aria-current={current[0] === slug ? 'page' : undefined}>{label}</Link>
    ));

    return (
        <main id="main-content" className="catalog-shell">
            <header className="catalog-page-heading">
                <div className="catalog-container">
                    <nav aria-label="현재 위치"><Link href="/" prefetch={false}>홈</Link><span aria-hidden="true">/</span><Link href="/Introduction_to_Item" prefetch={false}>제품소개</Link></nav>
                    <h1>{current[1]}</h1>
                </div>
            </header>
            <div className="catalog-container catalog-body">
                <nav className="catalog-sidebar" aria-label="제품 분류">
                    <h2>제품 분류</h2>
                    {links}
                </nav>
                <details key={current[0]} className="catalog-mobile-nav" onKeyDown={event => {
                    if (event.key === 'Escape' && event.currentTarget.open) {
                        event.currentTarget.open = false;
                        event.currentTarget.querySelector('summary')?.focus();
                    }
                }}>
                    <summary><span>제품 분류</span>{current[1]}</summary>
                    <nav aria-label="제품 분류">{links}</nav>
                </details>
                <section className="catalog-content" aria-label={current[1]}>{children}</section>
            </div>
        </main>
    );
}
