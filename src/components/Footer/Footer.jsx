import styles from './Footer.module.css';

export function Footer({author}) {
    return (

        <footer className={styles.footer}>
            <div className={styles.inner}>
                <p className={styles.text}>
                    © {currentYear} {author}. All rights reserved.
                </p>
            </div>
        </footer>
    )
}