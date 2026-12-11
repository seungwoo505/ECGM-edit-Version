import styles from '../../AboutUs/_components/information.module.css';
import { pageMetadata } from '../../siteMetadata';

export const metadata = pageMetadata('공지사항', '억조종합기계 홈페이지 개편 안내 등 공지사항과 등록일을 확인하세요.');

export default function Notice() {
    return (
        <details className={styles.notice}>
            <summary>
                <span className={styles.noticeNumber} aria-label="공지 번호 1">1</span>
                <strong>홈페이지가 새롭게 단장했습니다.</strong>
                <span>관리자</span>
                <time dateTime="2023-09-01">2023.09.01</time>
            </summary>
            <p>억조종합기계(주) 홈페이지를 새롭게 단장했습니다.<br />많은 방문 바랍니다.</p>
        </details>
    );
}
