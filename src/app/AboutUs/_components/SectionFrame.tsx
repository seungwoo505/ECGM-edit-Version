'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import styles from './information.module.css';

type SectionLink = { href: string; label: string };

export function SectionFrame({ section, links, children, compactPage }: {
    section: string;
    links: SectionLink[];
    children: ReactNode;
    compactPage?: string;
}) {
    const pathname = usePathname().replace(/\.html$|\/$/, '');
    const current = links.find(link => link.href === pathname) ?? links[0];

    return (
        <main className={pathname === compactPage ? `${styles.frame} ${styles.compactFrame}` : styles.frame}>
            <header className={styles.masthead}>
                <div className={styles.inner}>
                    <nav className={styles.crumbs} aria-label="현재 위치">
                        <Link href="/" prefetch={false}>홈</Link><span aria-hidden="true">/</span>
                        <span>{section}</span>
                    </nav>
                    <h1>{current.label}</h1>
                </div>
            </header>
            <nav aria-label={section + ' 메뉴'} className={styles.sectionNav}>
                <div className={styles.inner}>
                    {links.map(link => (
                        <Link key={link.href} href={link.href} prefetch={false}
                            aria-current={link === current ? 'page' : undefined}>
                            {link.label}
                        </Link>
                    ))}
                </div>
            </nav>
            <div className={styles.content}>{children}</div>
        </main>
    );
}
