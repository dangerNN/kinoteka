import styles from './FilmCard.module.css';

export function FilmCard({ film }) {
  return (
    <article className={styles.card}>
      <div className={styles.posterWrap}>
        <img
          className={styles.poster}
          src={film.image}
          alt={film.title}
          loading="lazy"
        />
        <span className={styles.score}>🍅 {film.rt_score}%</span>
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{film.title}</h2>
        <p className={styles.meta}>
          {film.release_date} · {film.director}
        </p>
      </div>
    </article>
  );
}