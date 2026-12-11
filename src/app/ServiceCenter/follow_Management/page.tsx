import styles from '../../AboutUs/_components/information.module.css';
import { pageMetadata } from '../../siteMetadata';

export const metadata = pageMetadata('사후관리', '주방기기 A/S 전화 접수부터 수리 정보 확인, 일정 조정과 현장 방문까지 사후관리 절차를 안내합니다.');

const steps = [
    { name: '전화 접수', description: '032-578-3060으로 A/S를 신청합니다.' },
    { name: '정보 확인과 일정 조정', description: 'A/S팀 담당자가 연락해 고객 정보와 수리 내역을 확인하고 방문 일정을 조정합니다.' },
    { name: '현장 방문', description: 'A/S팀이 빠른 시일 안에 현장을 방문합니다.' },
    { name: '하자 처리', description: '하자 처리를 완료합니다.' },
];

export default function FollowManagement() {
    return (
        <>
            <div className={styles.support}>
                <div>
                    <h2>사후관리 전화 접수</h2>
                    <p>사후관리가 필요하신 경우 전화로 접수해 주세요. 고객님의 불편을 최소화할 수 있도록 사후관리팀이 전문적이고 신속하게 처리해 드립니다.</p>
                </div>
                <a className={styles.phone} href="tel:032-578-3060">032-578-3060</a>
            </div>
            <section className={styles.serviceSteps}>
                <h2>사후관리 절차</h2>
                <ol>{steps.map(step => <li key={step.name}><h3>{step.name}</h3><p>{step.description}</p></li>)}</ol>
            </section>
        </>
    );
}
