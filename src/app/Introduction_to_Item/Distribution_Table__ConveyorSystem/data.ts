import { catalogFile } from '../catalogPresentation';
import { productPages } from '../productData';

const imageDirectory = '/image/3-자율배식대일반배식대류/';
const riceTableSize = '650*650*850';
const sideDishModels = [
    ['900*650*850', '2구'],
    ['1200*650*850', '3구'],
    ['1500*650*850', '4구'],
];
const sideDishWidths = sideDishModels.map(([size]) => Number(size.split('*')[0]));

export const pages = productPages([[
    {
        id: '밥배식대',
        name: '밥배식대',
            comparisonFormat: { kind: 'dimensions', rowLabel: false },
        photos: [imageDirectory + '밥배식대1.png', imageDirectory + '밥배식대2.png'],
        description: `밥을 배식하는 배식대로 사용하며 상판을 밥솥의 깊이 만큼 턱을 주어야하며 밥솥을 편리하게 넣을 수 있도록 전면은 터지게 한다.
	상판, 몸체등 모든부위를 STS-304 27종으로 제작한다.
	주문제작이 가능하며 주문에 따라 보온, 비보온으로 제작한다.`,
        cardSpecs: [['제품 폭', riceTableSize.split('*')[0] + ' mm'], ['보온 옵션', '보온 · 비보온']],
        specifications: [['모델', '규격'], ['-', riceTableSize]],
    },
    {
        id: '반찬배식대',
        name: '반찬배식대',
            comparisonFormat: { kind: 'serving-counter' },
        photos: [imageDirectory + '반찬배식대1.png', imageDirectory + '반찬배식대2.png'],
        description: `조리된 음식을 받드에 담아 상부에 거치하여 배식이 용이하도록 사용하며 용도에 따라 보온기능, 보냉기능을 추가하여 제작할 수 있다.
	상부는 홈을내어 받드를 거치할 수 있도록 홈을 내어 제작한다.
	하부는 찬장 또는 오픈찬장으로 제작하여 받드나 기물등을 보관할 수 있도록 한다.
	상판, 몸체등 모든 부위를 STS-304 27종으로 제작한다.
	주문제작이 가능하며 주문에 따라 보온, 비보온, 보냉으로 제작한다.`,
        cardSpecs: [
            ['제품 폭', Math.min(...sideDishWidths) + '~' + Math.max(...sideDishWidths).toLocaleString('ko-KR') + ' mm'],
            ['배식구 수', sideDishModels.map(([, wells]) => wells).join(' · ')],
        ],
        specifications: [['규격', '사양'], ...sideDishModels],
    },
    {
        id: '자율배식대',
        name: '자율배식대',
        photos: [
            imageDirectory + '자율배식대1.png',
            imageDirectory + '자율배식대2.png',
            imageDirectory + '자율배식대3.png',
            imageDirectory + '자율배식대4.png',
        ],
        description: `식당에 설치하여 사용하는 배식대이며, 자율적으로 배식을 하는데 사용한다.
	주문제작`,
        // 카탈로그 PDF 38쪽의 보온·냉장 사양.
        cardSpecs: [
            ['보온 온도', '60 ℃'],
            ['보냉 온도', '10 ℃ 이하'],
        ],
        specifications: [],
        document: { label: '자율배식대 카탈로그 38쪽', href: catalogFile + '#page=38' },
    },
    {
        id: '배식용/퇴식용 콘베이어시스템',
        name: '배식용/퇴식용 콘베이어시스템',
        photos: [
            imageDirectory + '콘베어1.png',
            imageDirectory + '콘베어2.png',
            imageDirectory + '콘베어3.png',
            imageDirectory + '콘베어4.png',
        ],
        description: `짧은 시간에 많은 인원의 식사를 제공시 주방 종사원의 인력절감과 식사하는 사람의 퇴식을 편리하게 처리하는데 사용한다.
	주문제작`,
        // 카탈로그 PDF 43쪽의 콘베이어 배치 모델.
        cardSpecs: [
            ['모델', 'ECS-2000A~D'],
            ['제작 방식', '주문 제작'],
        ],
        specifications: [],
    },
]]);
