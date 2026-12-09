import styles from './Search.module.scss';

const Search = () => (
  <div className={styles.search}>
    <label htmlFor="search-input" className={styles['search__label']}>
      Поиск задач
    </label>

    <input
      id="search-input"
      type="text"
      placeholder="Найти задачу..."
      className={styles['search__input']}
    />
  </div>
);

export default Search;
