import styles from './FilmFilters.module.css';

export function FilmFilters({ filters, onChange, onReset }) {
  return (
    <form
      className={styles.panel}
      onSubmit={(event) => event.preventDefault()}
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor="film-search">
          Пошук за назвою
        </label>
        <input
          id="film-search"
          name="search"
          type="text"
          className={styles.control}
          placeholder="Наприклад, Totoro..."
          value={filters.search}
          onChange={onChange}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="film-director">
          Режисер
        </label>
        <select
          id="film-director"
          name="director"
          className={styles.control}
          value={filters.director}
          onChange={onChange}
        >
          <option value="all">Усі режисери</option>
          <option value="Hayao Miyazaki">Хаяо Міядзакі</option>
          <option value="Isao Takahata">Ісао Такахата</option>
          <option value="other">Інші режисери</option>
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="film-sort">
          Сортування
        </label>
        <select
          id="film-sort"
          name="sort"
          className={styles.control}
          value={filters.sort}
          onChange={onChange}
        >
          <option value="old">Спочатку старі</option>
          <option value="new">Спочатку нові</option>
          <option value="rating">За рейтингом</option>
        </select>
      </div>

      <button
        type="button"
        className={styles.resetBtn}
        onClick={onReset}
      >
        Скинути
      </button>
    </form>
  );
}