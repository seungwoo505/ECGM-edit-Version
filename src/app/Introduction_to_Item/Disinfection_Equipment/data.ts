import { productPages, type CardSpecs } from '../productData';

const imageDirectory = '/image/6-소독기기류/';
const cabinetModels = [
    ['ECES-901', '900*750*1950', '1P 220V'],
    ['ECES-1201', '1200*750*1950', '3P 380V'],
    ['ECES-1501', '1500*750*1950', '3P 380V'],
    ['ECES-1801', '1800*750*1950', '3P 380V'],
    ['ECES-2101', '2100*750*1950', '3P 380V'],
];
const cabinetWidths = cabinetModels.map(([, size]) => Number(size.split('*')[0]));
const basinModel = '1인용';
const basinSize = '450*450*850';

// 카탈로그 PDF 67~68쪽에 수록된 HACCP 소독기기의 수납 용량 예시.
const haccpExamples: CardSpecs = [
    ['ES-1850 예시', '컵 180개'],
    ['ES-1500 예시', '장갑 15켤레'],
];

export const pages = productPages([[
    {
        id: '전기식기소독고',
        name: '전기식기소독고',
            comparisonFormat: { kind: 'powered-cabinet' },
        photos: [
            imageDirectory + '전기식기소독고1.png',
            imageDirectory + '전기식기소독고2.png',
            imageDirectory + '전기식기소독고3.png',
            imageDirectory + '전기식기소독고4.png',
        ],
        description: `세척완료된 식기류를 건조하여 위생적으로 소독, 보관하는데 사용한다.
	몸체는 내.외부 이중구조로 하며 그 사이에는 밀도높은 단열재로 밀폐시켜 열손실을 줄일 수 있도록한다.
	문은 여닫이식으로 하며 문에 패킹을 부착하고 손잡이형 캐치를 부착한다.
	전기히터는 좌, 우 벽면에 설치하여 보호 칸막이를 부착하여 공기유통의 덕트역할을 할수 있도록 한다.
	상부 중앙에 공기의 순환을 위하여 팬을 설치하여 고내의 온도가 균일하게 한다.
	전기장치는 몸체의 상부쪽에 설치하고 누전차단기를 장착한다.`,
        cardSpecs: [
            ['제품 폭', Math.min(...cabinetWidths) + '~' + Math.max(...cabinetWidths).toLocaleString('ko-KR') + ' mm'],
            ['모델별 전원', '단상 220 V · 삼상 380 V'],
        ],
        specifications: [['모델', '규격', '전원'], ...cabinetModels],
    },
    {
        id: '손세정대(페달식)',
        name: '손세정대(페달식)',
            comparisonFormat: { kind: 'dimensions', rowLabel: '사용 인원' },
        photos: [imageDirectory + '손세정대(페달식).png'],
        description: `페달식, 전자감응식 타입으로 제작가능하다.`,
        cardSpecs: [['사용 인원', basinModel], ['외형 규격', basinSize.replaceAll('*', '×') + ' mm']],
        specifications: [['모델', '규격'], [basinModel, basinSize]],
    },
    {
        id: 'HACCP',
        name: 'HACCP',
            comparisonFormat: { kind: 'table' },
        photos: [
            imageDirectory + 'HACCP1.png',
            imageDirectory + 'HACCP2.png',
            imageDirectory + 'HACCP3.png',
            imageDirectory + 'HACCP4.png',
            imageDirectory + 'HACCP5.png',
            imageDirectory + 'HACCP6.png',
            imageDirectory + 'HACCP7.png',
            imageDirectory + 'HACCP8.png',
            imageDirectory + 'HACCP9.png',
        ],
        cardSpecs: haccpExamples,
        specifications: [['카탈로그 모델', '수납 용량'], ...haccpExamples],
    },
]]);
