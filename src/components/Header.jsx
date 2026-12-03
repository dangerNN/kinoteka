import styles from './Header.module.css';

export function Header({ title}) {
    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <div className={styles.brand}>
                    <span className={styles.icon} aria-hidden="true"></span>
                    <span className={styles.title}>{title}</span>
                </div>
            </div>
        </header>
    )
}