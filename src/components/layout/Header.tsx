import styles from './Header.module.css';

export function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🏠</span>
          <span className={styles.logoText}>RentView</span>
        </div>
      </div>
      <div className={styles.right}>
        <span className={styles.date}>{today}</span>
      </div>
    </header>
  );
}
