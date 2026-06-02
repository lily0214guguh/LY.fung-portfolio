import ProfileColumn from './ProfileColumn';
import SkillsColumn from './SkillsColumn';
import styles from './AboutSection.module.css';

function AboutSection() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <ProfileColumn />
          <SkillsColumn />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
