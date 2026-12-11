import type { ReactNode } from 'react';
import { SectionFrame } from '../AboutUs/_components/SectionFrame';

const links = [
    { href: '/ServiceCenter/Notice', label: '공지사항' },
    { href: '/ServiceCenter/follow_Management', label: '사후관리' },
    { href: '/ServiceCenter/Reference_Room', label: '자료실' },
];

export default function ServiceCenterLayout({ children }: { children: ReactNode }) {
    return <SectionFrame section="고객센터" links={links}>{children}</SectionFrame>;
}
