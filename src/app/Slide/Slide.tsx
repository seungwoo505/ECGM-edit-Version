'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { preload } from 'react-dom';
import './Slide.css';

const slides = [
  { title: ['주방 설계부터', '시공·사후관리까지'], description: '억조종합기계가 업소용 주방과 단체급식에 필요한 장비를 설계하고 생산합니다.' },
  { title: ['조리 환경에 맞춘', '업소용 주방기기'], description: '가스렌지와 부침기, 회전식국솥의 모델별 용도와 규격을 확인하세요.' },
  { title: ['조리에서 배식까지,', '단체급식 설비'], description: '배식대와 콘베이어, 식판 세척과 소독에 필요한 기기를 살펴보세요.' },
  { title: ['현장에서 보는', '주방 시공 사례'], description: '억조종합기계의 시공사진에서 실제 현장의 장비와 배치를 확인하세요.' },
];

const motionQuery = '(prefers-reduced-motion: reduce)';
const compactHeroMedia = '(max-width: 440px)';
const rotationDelay = 8000;

function desktopImages(base: string, format: 'avif' | 'webp') {
  return [640, 1280, 1920].map(width => `${base}-${width}.${format} ${width}w`).join(', ');
}

function subscribeToMotionPreference(notify: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}

function reducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

export default function Slide() {
  const hero = useRef<HTMLElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useSyncExternalStore(subscribeToMotionPreference, reducedMotion, () => true);
  const playing = !paused && !reduceMotion;
  const slide = slides[index];
  const imageBase = `/optimized/hero-${index + 1}`;

  if (index === 0) {
    preload(`${imageBase}-mobile-square.avif`, {
      as: 'image', type: 'image/avif', media: compactHeroMedia, fetchPriority: 'high',
    });
  }

  useEffect(() => {
    if (!playing || !hero.current) return;
    let inView = !('IntersectionObserver' in window);
    let preloadTimer: number;
    let rotationTimer: number;

    function preloadNext() {
      const current = photo.current?.currentSrc;
      if (!current) return;
      const nextBase = `/optimized/hero-${(index + 1) % slides.length + 1}`;
      // Every slide has the same candidates. Reuse the browser's format and crop choice.
      const image = new window.Image();
      image.src = current.replace(imageBase + '-', nextBase + '-');
    }

    function clearTimers() {
      window.clearTimeout(preloadTimer);
      window.clearTimeout(rotationTimer);
    }

    function schedule() {
      clearTimers();
      if (!inView || document.hidden) return;
      preloadTimer = window.setTimeout(preloadNext, rotationDelay - 1500);
      rotationTimer = window.setTimeout(() => setIndex(current => (current + 1) % slides.length), rotationDelay);
    }

    const observer = inView ? undefined : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    observer?.observe(hero.current);
    document.addEventListener('visibilitychange', schedule);
    schedule();
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      clearTimers();
    };
  }, [index, imageBase, playing]);

  function move(offset: number) {
    setPaused(true);
    setIndex(current => (current + offset + slides.length) % slides.length);
  }

  return (
    <section ref={hero} className="home-hero relative isolate overflow-hidden" aria-label="억조종합기계 소개" aria-roledescription="슬라이드 쇼"
      onFocusCapture={event => {
        if (event.target.matches(':focus-visible') && !event.currentTarget.contains(event.relatedTarget)) setPaused(true);
      }}>
      <picture key={imageBase} className="home-hero__photo">
        <source media={compactHeroMedia} type="image/avif" srcSet={`${imageBase}-mobile-square.avif`} />
        <source media={compactHeroMedia} srcSet={`${imageBase}-mobile-square.webp`} />
        <source media="(max-width: 639px)" type="image/avif" srcSet={`${imageBase}-mobile.avif`} />
        <source media="(max-width: 639px)" srcSet={`${imageBase}-mobile.webp`} />
        <source type="image/avif" sizes="100vw" srcSet={desktopImages(imageBase, 'avif')} />
        <source sizes="100vw" srcSet={desktopImages(imageBase, 'webp')} />
        <img ref={photo} src={`${imageBase}-1280.webp`} alt="" width={1920} height={400}
          loading="eager" decoding={index === 0 ? 'sync' : 'async'} fetchPriority={index === 0 ? 'high' : 'auto'} />
      </picture>
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
            <h1>{slide.title.map(line => <span key={line}>{line}</span>)}</h1>
            <p>{slide.description}</p>
          </div>
          <div className="home-hero__actions flex flex-wrap items-center">
            <Link className="home-hero__primary" href="/Introduction_to_Item" prefetch={false}>제품 보기 <span aria-hidden="true">→</span></Link>
            <Link className="home-hero__secondary" href="/Performance/ConstructionPhotos" prefetch={false}>시공 사례 <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="home-hero__controls" role="group" aria-label="배너 전환">
          <span className="home-hero__position" aria-label={`${slides.length}장 중 ${index + 1}번째`}>
            <b>{String(index + 1).padStart(2, '0')}</b><i aria-hidden="true" /><span>{String(slides.length).padStart(2, '0')}</span>
          </span>
          <button type="button" onClick={() => move(-1)} aria-label="이전 배너"><i className="home-hero__chevron home-hero__chevron--prev" /></button>
          <button className="home-hero__auto" type="button" disabled={reduceMotion} onClick={() => setPaused(!paused)} aria-label={paused ? '배너 자동 재생' : '배너 일시정지'}>
            <i className={paused ? 'home-hero__play' : 'home-hero__pause'} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="다음 배너"><i className="home-hero__chevron" /></button>
        </div>
      </div>
    </section>
  );
}
