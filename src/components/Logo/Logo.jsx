import styles from './Logo.module.css';

function Logo() {
  return (
    <a href="#home" className={styles.logo} aria-label="LY.DESIGN Home">
      <span className={styles.icon} aria-hidden="true">
        <img
          src="/images/logo.png"
          alt=""
          className={styles.image}
        />
      </span>
      <span className={styles.text}>LY.DESIGN</span>
    </a>
  );
}

export default Logo;
