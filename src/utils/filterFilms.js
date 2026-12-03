export const INITIAL_FILTERS = {
  search: '',
  director: 'all',
  sort: 'old',
};

export function filterFilms(films, filters) {
  const query = filters.search.trim().toLowerCase();

  const filtered = films.filter((film) => {
    const matchesSearch = film.title.toLowerCase().includes(query);

    let matchesDirector = true;
    if (filters.director === 'other') {
      matchesDirector =
        film.director !== 'Hayao Miyazaki' &&
        film.director !== 'Isao Takahata';
    } else if (filters.director !== 'all') {
      matchesDirector = film.director === filters.director;
    }

    return matchesSearch && matchesDirector;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === 'new') {
      return Number(b.release_date) - Number(a.release_date);
    }
    if (filters.sort === 'rating') {
      return Number(b.rt_score) - Number(a.rt_score);
    }
    return Number(a.release_date) - Number(b.release_date);
  });
}