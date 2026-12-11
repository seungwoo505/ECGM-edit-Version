import { ventilationSpecFile } from '../catalogPresentation';
import { productPages } from '../productData';

const imageRoot = '/image/8-취반기기&냉온음수대&배기후드/';

const fountainWidths = [1200, 1500, 1800, 2100];
const fountainDepth = 750;
const riceWasherCapacity = 40;

export const pages = productPages([
    [
        {
            id: '냉온음수대',
            name: '냉온음수대',
            comparisonFormat: { kind: 'dimensions' },
            photos: [
                imageRoot + '냉온음수대1.png',
                imageRoot + '냉온음수대2.png',
                imageRoot + '냉온음수대3.png',
                imageRoot + '냉온음수대4.png',
            ],
            description: `대용량 정수기로 식수 공급시 사용된다.
	냉수, 온수 수량은 원하는대로 제작 가능하다.
	상부 컵찬장도 주문에 따라 달라진다.
	주문제작`,
            cardSpecs: [
                ['제품 폭', `${Math.min(...fountainWidths).toLocaleString('ko-KR')}~${Math.max(...fountainWidths).toLocaleString('ko-KR')} mm`],
                ['깊이', `${fountainDepth} mm`],
            ],
            specifications: [
                ['모델', '규격'],
                ...fountainWidths.map(width => [`EGWF-${width}`, `${width}*${fountainDepth}*1800`]),
            ],
        },
        {
            id: '수압식세미기',
            name: '수압식세미기',
            comparisonFormat: { kind: 'capacity' },
            photos: [imageRoot + '수압식세미기.png'],
            description: `수량의 쌀을 세미하기에 편리하다.
	원통의 몸체에 하부는 원뿔형의 깔데기 모양으로 하고 상부테두리는 턱을 주어 오버플로우 기능을 할 수 있도록 한다.
	세미관은 중앙에 세우며 쌀과 물의 혼합이 원만한 간격을 유지하도록 하며 좌.우로 회전할 수 있도록 한다.
	전기선이 필요없어 설치가 편리하다.`,
            cardSpecs: [['쌀 용량', `${riceWasherCapacity} kg`], ['동력 방식', '수압식']],
            specifications: [['모델', '용량', '규격'], ['ECR-40', `${riceWasherCapacity}㎏`, 'Ø590*1250']],
        },
        // Installation and exhaust specifications appear on catalogue page 105.
        {
            id: '배기후드',
            name: '배기후드',
            photos: [
                imageRoot + '배기후드1.png',
                imageRoot + '배기후드2.png',
                imageRoot + '배기후드3.png',
                imageRoot + '배기후드4.png',
            ],
            description: '조리기기 위에 설치해 냄새와 수증기를 배출합니다. 현장 여건에 따라 주문 제작합니다.',
            cardSpecs: [['설치 위치', '조리기기 상부'], ['환기 방식', '강제 배기']],
            specifications: [],
        },
        // Module ceiling supply and exhaust specifications appear on page 2 of the PDF.
        {
            id: '주방환기 모듈 천장시스템',
            name: '주방환기 모듈 천장시스템',
            photos: [
                imageRoot + '주방환기 모듈 천장시스템1.png',
                imageRoot + '주방환기 모듈 천장시스템2.png',
                imageRoot + '주방환기 모듈 천장시스템3.png',
            ],
            description: '천장 전면의 모듈로 공기를 공급하고 배출합니다. 현장 여건에 따라 주문 제작합니다.',
            cardSpecs: [['설치 위치', '천장 전면'], ['환기 방식', '급기 · 배기']],
            specifications: [],
            document: { label: '주방환기시스템 사양서', href: ventilationSpecFile },
        },
    ],
]);
