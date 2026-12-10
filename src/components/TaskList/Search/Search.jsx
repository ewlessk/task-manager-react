import { useState } from 'react';

import styles from './Search.module.scss';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className={styles.search}>
      <label htmlFor="search-input" className={styles['search__label']}>
        Поиск задач
      </label>

      <input
        id="search-input"
        type="text"
        placeholder="Найти задачу..."
        className={styles['search__input']}
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
    </div>
  );
};

export default Search;
