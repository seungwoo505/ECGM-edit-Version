import styles from '../../AboutUs/_components/information.module.css';
import { pageMetadata } from '../../siteMetadata';

export const metadata = pageMetadata('거래처', '억조종합기계가 주방기기를 납품한 기업, 공공기관과 교육기관 등 주요 거래처를 확인하세요.');

const clients = [
    {
        group: '기업·산업',
        names: [
            'SK하이닉스', 'SK주식회사 C&C', 'SK건설', 'SK이노베이션', 'SK D&D', 'SK에너지',
            'SK가스', 'SK하이스텍', 'SK브로드밴드', 'SK인천석유화학', 'SK케미칼', '행복나래',
            '현대자동차그룹', '현대위아', '삼성물산', '삼성웰스토리', '현대중공업', '한진중공업',
            '태영', '포스코건설', '현대그린푸드', '삼광글라스', 'SBS미디어홀딩스', '네이버',
            '보루네오', 'HANADAPCO', '태평양개발',
        ],
    },
    {
        group: '공공기관',
        names: [
            '법무부', '법무부 출입국·외국인정책본부', '법무부 교정본부', '남양주세무서',
            '국토교통인재개발원', '울산자유무역지역관리원', '춘천우체국', '서귀포경찰서',
            '한국전력공사', '인천광역시 남동구', '서울남부지방법원', '코레일', '서울특별시 상수도사업본부',
        ],
    },
    {
        group: '의료·복지',
        names: [
            '가톨릭관동대학교 국제성모병원', '마리스텔라', '연세대학교 의료원', '가톨릭대학교 인천성모병원',
            '나은병원', '플러스병원', '목동제일여성병원', '가평꽃동네', '서구노인복지관', '검단복지회관',
            '동구노인복지관', '논현종합사회복지관', '강동노인종합복지관', '안양시노인종합복지관',
        ],
    },
    {
        group: '교육',
        names: [
            '농협장학관', '인천가톨릭대학교', '제주대학교', '영화국제관광고등학교', '인천미래생활고등학교',
            '마전중학교', '인천당산초등학교', '인천선학초등학교', '장안대학교',
        ],
    },
    {
        group: '호텔·문화·레저',
        names: [
            '한화 아쿠아플라넷 일산', '롯데월드 언더씨킹덤', '포천힐스 컨트리클럽',
            'Maris', '베스트웨스턴', '인천그랜드 C·C',
        ],
    },
];

export default function MajorClient() {
    return (
        <>
            <div className={styles.clientGroups}>
                {clients.map(({ group, names }) => (
                    <section key={group}>
                        <h2>{group}</h2>
                        <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
                    </section>
                ))}
            </div>
            <a className={styles.textLink} style={{ marginTop: '2rem' }} href="/image/시공사진/Enterprise.jpg" target="_blank" rel="noreferrer">
                거래처 로고 원본 보기 <span aria-hidden="true">↗</span>
            </a>
        </>
    );
}
