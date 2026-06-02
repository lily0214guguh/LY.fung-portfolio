import SectionHeader from '../SectionHeader/SectionHeader';
import styles from './ProfileColumn.module.css';

const EDUCATION_ITEMS = [
  'Academic Excellence: Cumulative GPA 3.73 / 4.0 (Grade A)',
  'Honors: Recipient of the Outstanding Overseas Chinese Student Scholarship (2023) awarded by the Overseas Chinese Affairs Commission.',
  'Relevant Coursework: Brand Identity Design, Cultural & Creative Product Design, Visual Communication, Digital Marketing...',
];

function ProfileColumn() {
  return (
    <div className={styles.column}>
      <header className={styles.profileHeader}>
        <h2 className={styles.name}>FUNG LOK YEE, LILY</h2>
        <p className={styles.role}>
          A GRAPHIC DESIGNER &amp; PORTRAIT PHOTOGRAPHER
        </p>
        <div className={styles.contact}>
          <p>Phone: (+852)5400 0689</p>
          <p>Email: lyfung214@gmail.com</p>
        </div>
      </header>

      <SectionHeader title="SUMMARY">
        <p className={styles.bodyText}>
          With a Bachelor&apos;s degree in Commercial Design and a proven track
          record of winning awards in cultural and creative design. Experienced
          in brand identity (VIS), digital marketing, and event planning through
          diverse internships across Hong Kong, Taiwan, and Zhejiang.
          Proficient in industry-standard tools including Adobe Creative Suite,
          Procreate, and Midjourney. Dedicated to delivering impactful visual
          solutions that bridge cultural insights with market trends.
        </p>
      </SectionHeader>

      <SectionHeader title="EDUCATION">
        <div className={styles.education}>
          <p className={styles.eduDates}>2020 - 2024</p>
          <p className={styles.eduSchoolDegree}>
            <span className={styles.eduSchool}>
              Chung Yuan Christian University (Taiwan)
            </span>
            <span className={styles.eduSlash} aria-hidden="true">
              /
            </span>
            <span className={styles.eduDegree}>Bachelor of Commercial Design</span>
          </p>
          <ul className={styles.eduList}>
            {EDUCATION_ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </SectionHeader>
    </div>
  );
}

export default ProfileColumn;
