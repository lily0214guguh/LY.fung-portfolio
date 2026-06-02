import styles from './DecorativeCircles.module.css';

function DecorativeCircles() {
  return (
    <div className={styles.circles} aria-hidden="true">
      <span className={`${styles.circle} ${styles.pink}`} />
      <span className={`${styles.circle} ${styles.blueLight}`} />
      <span className={`${styles.circle} ${styles.blueDark}`} />
    </div>
  );
}

export default DecorativeCircles;
