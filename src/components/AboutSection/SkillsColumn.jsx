import Button from '../Button/Button';
import SectionHeader from '../SectionHeader/SectionHeader';
import SkillPill from './SkillPill';
import styles from './SkillsColumn.module.css';

const SKILLS = [
  'Brand Design',
  'Photographic',
  'Photoshop',
  'Illustrator',
  'Lightroom',
  'Indesign',
  'Canva',
  'Procreate',
  'Figma',
  'Midjourney',
  'Hailuo',
  'Kling',
];

function SkillsColumn() {
  return (
    <div className={styles.column}>
      <SectionHeader title="SKILLS">
        <div className={styles.grid}>
          {SKILLS.map((skill) => (
            <SkillPill key={skill} name={skill} />
          ))}
        </div>
      </SectionHeader>

      <div className={styles.actions}>
        <p className={styles.moreInfo}>More Information...</p>
        <div className={styles.buttons}>
          <Button variant="blue" href="#">
            DOWNLOAD CV
          </Button>
          <Button variant="pink" href="#works">
            EXPLORE MY WORK →
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SkillsColumn;
