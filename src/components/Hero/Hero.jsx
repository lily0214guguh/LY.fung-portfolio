import Button from '../Button/Button';
import Tag from '../Tag/Tag';
import DecorativeCircles from './DecorativeCircles';
import styles from './Hero.module.css';

const TAGS = [
  'photography',
  'VIS Design',
  'Marketing',
  'Illustration',
  'HK Travel Planner',
];

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <DecorativeCircles />

          <div className={styles.content}>
            <p className={styles.greeting}>Hello I&apos;m Ly.Fung,</p>
            <h1 className={styles.title}>
              A Graphic Designer &amp; Portrait Photographer
            </h1>
            <p className={styles.description}>
              I specialize in crafting tailor-made visual solutions that bring a
              brand&apos;s soul to life. From developing comprehensive Visual
              Identity Systems(VIS) to capturing one-of-a-kind portraits, I
              ensure every detail is meticulously designed to reflect your
              unique personality and aesthetic.
            </p>

            <div className={styles.tags}>
              {TAGS.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>

            <div className={styles.cta}>
              <Button variant="pink" href="#works">
                EXPLORE MY WORK →
              </Button>
            </div>
          </div>
        </div>

        <a href="#about" className={styles.scrollHint} aria-label="Scroll to about section">
          <span className={styles.arrow}>↓</span>
        </a>
      </div>
    </section>
  );
}

export default Hero;
