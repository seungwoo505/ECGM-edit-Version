import type { ReactNode } from 'react';
import { SectionFrame } from './_components/SectionFrame';

const links = [
    { href: '/AboutUs/Greeting', label: '인사말' },
    { href: '/AboutUs/History', label: '회사연혁' },
    { href: '/AboutUs/BusinessItem', label: '영업종목' },
    { href: '/AboutUs/Cretificates', label: '인증서 및 수상' },
];

export default function AboutUsLayout({ children }: { children: ReactNode }) {
    return <SectionFrame section="회사소개" links={links}>{children}</SectionFrame>;
}
