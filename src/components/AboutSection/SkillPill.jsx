import styles from './SkillPill.module.css';

function SkillPill({ name }) {
  return <span className={styles.pill}>{name}</span>;
}

export default SkillPill;
