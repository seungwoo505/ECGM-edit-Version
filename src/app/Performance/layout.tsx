import type { ReactNode } from 'react';
import { SectionFrame } from '../AboutUs/_components/SectionFrame';

const links = [
    { href: '/Performance/MajorClient', label: '거래처' },
    { href: '/Performance/ConstructionPhotos', label: '시공사진' },
];

export default function PerformanceLayout({ children }: { children: ReactNode }) {
    return <SectionFrame section="시공사진" links={links} compactPage="/Performance/ConstructionPhotos">{children}</SectionFrame>;
}
