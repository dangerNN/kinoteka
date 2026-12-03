import { useState } from 'react';
import { FilmCard } from '../../components/FilmCard/FilmCard.jsx';
import { FilmFilters } from '../../components/FilmFilters/FilmFilters.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import { FILMS_URL } from '../../api/endpoints.js';
import { INITIAL_FILTERS, filterFilms } from '../../utils/filterFilms.js';
import styles from './HomePage.module.css';

export function HomePage() {
  const { data: films, isLoading, error } = useFetch(FILMS_URL);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  function handleFilterChange(event) {
    const { name, value } = event.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
  }

  const visibleFilms = Array.isArray(films) ? filterFilms(films, filters) : [];

  return (
    <>
      <h1 className={styles.heading}>Фільми студії Ghibli</h1>

      {isLoading && (
        <p className={styles.status}>⏳ Завантажуємо фільми...</p>
      )}

      {error && (
        <p className={styles.error}>
          ⚠️ Не вдалося завантажити фільми: {error}
        </p>
      )}

      {!isLoading && !error && Array.isArray(films) && (
        <>
          <FilmFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          <p className={styles.counter}>
            Знайдено: {visibleFilms.length} з {films.length}
          </p>

          {visibleFilms.length === 0 ? (
            <p className={styles.empty}>🔍 Нічого не знайдено</p>
          ) : (
            <section className={styles.grid}>
              {visibleFilms.map((film) => (
                <FilmCard key={film.id} film={film} />
              ))}
            </section>
          )}
        </>
      )}
    </>
  );
}