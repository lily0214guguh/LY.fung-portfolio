import styles from './Divider.module.css';

function Divider() {
  return (
    <div className={styles.divider} role="presentation">
      <div className={styles.container}>
        <div className={styles.lineWrap}>
          <span className={styles.labelLeft}>ABOUT ME</span>
          <span className={styles.labelCenter}>LY.FUNG</span>
          <span className={styles.labelRight}>2.14</span>
          <div className={styles.dashedLine} />
        </div>
      </div>
    </div>
  );
}

export default Divider;
