import { statSync } from 'node:fs';
import { join } from 'node:path';
import { catalogFile, ventilationSpecFile } from '../../Introduction_to_Item/catalogPresentation';
import { pageMetadata } from '../../siteMetadata';

export const metadata = pageMetadata('자료실', '제품 모델과 규격을 담은 종합 카탈로그와 주방환기시스템 사양서를 PDF로 열거나 내려받을 수 있습니다.');

const documents = [
    {
        title: '종합 카탈로그',
        description: '제품 분류별 모델과 규격',
        href: catalogFile,
    },
    {
        title: '주방환기시스템 사양서',
        description: '주방 급·배기 모듈과 천장 시스템 구성',
        href: ventilationSpecFile,
    },
];

const actionClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded border px-4 text-sm font-semibold';

export default function ReferenceRoom() {
    return (
        <ul aria-label="제품 자료" role="list" className="m-0 list-none border-t-2 border-[#2b3033] p-0">
            {documents.map(({ title, description, href }) => {
                const megabytes = statSync(join(process.cwd(), 'public', href)).size / 1_000_000;
                const displayedSize = megabytes < 10 ? megabytes.toFixed(1) : Math.round(megabytes);
                return (
                    <li key={href} className="grid items-center gap-4 border-b border-[#d7dadd] px-1 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8">
                        <div>
                            <strong className="block text-xl leading-snug tracking-tight">{title}</strong>
                            <p className="mt-1 mb-2 text-[#50585b]">{description}</p>
                            <span className="text-sm font-medium text-[#50585b]">PDF · {displayedSize} MB</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <a href={href} target="_blank" rel="noreferrer" aria-label={title + ' 보기 (새 창)'}
                                className={actionClass + ' border-[#cfd2d4] bg-white text-[#292d30] hover:border-[#292d30]'}>
                                보기 <span aria-hidden="true">↗</span>
                            </a>
                            <a href={href} download aria-label={title + ' 다운로드'}
                                className={actionClass + ' border-[#292d30] bg-[#292d30] text-white hover:border-[#9e2025] hover:bg-[#9e2025]'}>
                                다운로드
                            </a>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
