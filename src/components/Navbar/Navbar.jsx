import { useEffect, useState } from 'react';
import Logo from '../Logo/Logo';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT ME', href: '#about' },
  { id: 'works', label: 'WORKS', href: '#works' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

function getActiveFromHash() {
  const hash = window.location.hash.replace('#', '');
  return hash || '';
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const updateActiveLink = () => setActiveLink(getActiveFromHash());
    updateActiveLink();
    window.addEventListener('hashchange', updateActiveLink);

    return () => {
      window.removeEventListener('hashchange', updateActiveLink);
    };
  }, []);

  const toggleMenu = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);
  const handleNavClick = (id) => {
    setActiveLink(id);
    closeMenu();
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Logo />

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={toggleMenu}
        >
          <span className={styles.menuBar} />
          <span className={styles.menuBar} />
          <span className={styles.menuBar} />
        </button>

        <nav
          id="main-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
        >
          <ul className={styles.navList}>
            {NAV_LINKS.map(({ id, label, href }) => (
              <li key={id}>
                <a
                  href={href}
                  className={`${styles.navLink} ${
                    activeLink === id ? styles.active : ''
                  }`}
                  onClick={() => handleNavClick(id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
