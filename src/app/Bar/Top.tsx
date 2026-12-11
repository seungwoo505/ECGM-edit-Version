'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import logo from '/public/image/메인/MainLogo.png';
import { navigation } from './navigation';
import './Top.css';

export default function Top() {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [drawerMounted, setDrawerMounted] = useState(false);

  function openDrawer() {
    // Let the native dialog focus its close button on the first opening, too.
    if (!drawerMounted) flushSync(() => setDrawerMounted(true));
    mobile.current?.showModal();
  }

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 960px)');
    const closeDrawer = () => { if (desktop.matches) mobile.current?.close(); };
    desktop.addEventListener('change', closeDrawer);
    function closeMenus() {
      setOpen(null);
      mobile.current?.close();
    }
    window.addEventListener('popstate', closeMenus);
    return () => {
      desktop.removeEventListener('change', closeDrawer);
      window.removeEventListener('popstate', closeMenus);
    };
  }, []);

  function links(items: string[][]) {
    return items.map(([href, label]) => (
      <Link key={href} href={href} prefetch={false} aria-current={pathname === href ? 'page' : undefined}
        onClick={() => { setOpen(null); mobile.current?.close(); }}>
        {label}
      </Link>
    ));
  }

  return (
    <header className="site-header">
      <a className="site-skip" href="#site-content">본문 바로가기</a>
      <div className="site-header__inner mx-auto flex items-center justify-between">
        <Link href="/" prefetch={false} aria-label="억조종합기계 홈" className="site-brand" onClick={() => setOpen(null)}>
          {/* The exported logo is a 1 kB PNG with fixed intrinsic dimensions. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} width={logo.width} height={logo.height} alt="" />
          <span>억조종합기계(주)</span>
        </Link>
        <nav ref={nav} className="site-nav" aria-label="주 메뉴"
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}
          onKeyDown={event => {
            if (event.key === 'Escape' && open) {
              nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
              setOpen(null);
            }
          }}>
          {navigation.map(({ label, href, links: items }, index) => (
            <div className="site-nav__group" key={href}>
              <Link href={href} prefetch={false} onClick={() => setOpen(null)}
                aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
              {items.length > 0 && <>
                <button type="button" className="site-nav__toggle" aria-label={label + ' 하위 메뉴'}
                  aria-expanded={open === href} aria-controls={'flyout-' + index}
                  onClick={() => setOpen(open === href ? null : href)}><i aria-hidden="true" /></button>
                <div id={'flyout-' + index} hidden={open !== href}
                  className={'site-flyout' + (items.length > 5 ? ' site-flyout--wide' : '')}>
                  {open === href && links(items)}
                </div>
              </>}
            </div>
          ))}
        </nav>
        <a className="site-header__contact" href="tel:032-578-3060">전화 상담 <span aria-hidden="true">↗</span></a>
        <button type="button" className="site-menu-button" aria-label="전체 메뉴 열기" aria-haspopup="dialog"
          onClick={openDrawer}><span aria-hidden="true" /></button>
      </div>
      <dialog ref={mobile} className="site-drawer" aria-label="전체 메뉴"
        onClick={event => { if (event.target === mobile.current) mobile.current.close(); }}>
        {drawerMounted && <div className="site-drawer__inner">
          <div className="site-drawer__heading"><strong>전체 메뉴</strong>
            <button type="button" aria-label="전체 메뉴 닫기" onClick={() => mobile.current?.close()}>×</button>
          </div>
          <nav aria-label="모바일 메뉴">
            {navigation.map(({ href, label, links: items }) => items.length ? (
              <details key={href} name="mobile-sections">
                <summary>{label}<i aria-hidden="true" /></summary>
                <div>{links(items)}</div>
              </details>
            ) : <Link href={href} key={href} prefetch={false} onClick={() => mobile.current?.close()}>{label}</Link>)}
          </nav>
          <a className="site-drawer__phone" href="tel:032-578-3060">전화 상담 <strong>032-578-3060</strong></a>
        </div>}
      </dialog>
    </header>
  );
}
