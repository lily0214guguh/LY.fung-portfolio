import styles from './Button.module.css';

const VARIANT_CLASS = {
  pink: styles.pink,
  blue: styles.blue,
};

function Button({
  children,
  variant = 'pink',
  href,
  onClick,
  className = '',
  type = 'button',
}) {
  const classes = [styles.button, VARIANT_CLASS[variant], className]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
