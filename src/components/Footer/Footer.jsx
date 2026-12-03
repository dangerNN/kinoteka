import styles from './Footer.module.css';

export function Footer({ author }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.text}>
          © {currentYear} · {author} · дані: Studio Ghibli API
        </p>
      </div>
    </footer>
  );
}