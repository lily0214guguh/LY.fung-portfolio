import styles from './SectionHeader.module.css';

function SectionHeader({ title, children }) {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.line} />
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}

export default SectionHeader;
