import { Header } from './components/Header/Header.jsx';
import { Footer } from './components/Footer/Footer.jsx';
import { FilmCard } from './components/FilmCard/FilmCard.jsx';
import { useFetch } from './hooks/useFetch.js';
import { FILMS_URL } from './api/endpoints.js';
import styles from './App.module.css';

function App() {
  const { data: films, isLoading, error } = useFetch(FILMS_URL);

  return (
    <div className={styles.layout}>
      <Header title="Кінотека Ghibli" />
      <main className={styles.main}>
        <h1 className={styles.heading}>Фільми студії Ghibli</h1>

        {isLoading && (
          <p className={styles.status}>⏳ Завантажуємо фільми...</p>
        )}

        {error && (
          <p className={styles.error}>
            ⚠️ Не вдалося завантажити фільми: {error}
          </p>
        )}

        {!isLoading && !error && films && (
          <>
            <p className={styles.counter}>
              Знайдено: {films.length} з {films.length}
            </p>
            <section className={styles.grid}>
              {films.map((film) => (
                <FilmCard key={film.id} film={film} />
              ))}
            </section>
          </>
        )}
      </main>
      <Footer author="Данііл Свєчкарьов" />
    </div>
  );
}

export default App;