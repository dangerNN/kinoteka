import { Link, useParams } from 'react-router';
import { useFetch } from '../../hooks/useFetch.js';
import { getFilmUrl } from '../../api/endpoints.js';
import { formatDuration } from '../../utils/formatDuration.js';
import styles from './FilmPage.module.css';

export function FilmPage() {
  const { id } = useParams();
  const { data: film, isLoading, error } = useFetch(getFilmUrl(id));

  if (isLoading) {
    return <p className={styles.status}>⏳ Завантажуємо інформацію про фільм...</p>;
  }

  if (error || !film) {
    return (
      <section className={styles.notFound}>
        <h1 className={styles.title}>Фільм не знайдено</h1>
        <p className={styles.text}>
          Такого фільму немає в каталозі або сталася помилка завантаження.
        </p>
        <Link to="/" className={styles.backLink}>
          ← До всіх фільмів
        </Link>
      </section>
    );
  }

  return (
    <article className={styles.page}>
      <Link to="/" className={styles.backLink}>
        ← До всіх фільмів
      </Link>

      {film.movie_banner && (
        <div className={styles.bannerWrap}>
          <img
            src={film.movie_banner}
            alt={`Банер фільму ${film.title}`}
            className={styles.banner}
          />
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.posterWrap}>
          <img
            src={film.image}
            alt={film.title}
            className={styles.poster}
          />
        </div>

        <div className={styles.details}>
          <h1 className={styles.title}>{film.title}</h1>
          <p className={styles.originalTitle}>
            {film.original_title}
            {film.original_title_romanised ? ` (${film.original_title_romanised})` : ''}
          </p>

          <dl className={styles.metaList}>
            <div className={styles.metaItem}>
              <dt>Режисер</dt>
              <dd>{film.director}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt>Продюсер</dt>
              <dd>{film.producer}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt>Рік виходу</dt>
              <dd>{film.release_date}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt>Тривалість</dt>
              <dd>{formatDuration(film.running_time)}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt>Рейтинг</dt>
              <dd>🍅 {film.rt_score}%</dd>
            </div>
          </dl>

          <p className={styles.description}>{film.description}</p>
        </div>
      </div>
    </article>
  );
}