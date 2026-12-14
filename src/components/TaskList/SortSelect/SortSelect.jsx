import { useState } from 'react';

import styles from './SortSelect.module.scss';

const sortOptions = [
  { id: 'default', label: 'По умолчанию' },
  { id: 'alphabetical', label: 'По алфавиту' },
  { id: 'status', label: 'По статусу' },
];

const SortSelect = ({ sortOption, setSortOption }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentOption = sortOptions.find((option) => option.id === sortOption) || sortOptions[0];

  const handleOptionClick = (id) => {
    setSortOption(id);
    setIsOpen(false);
  };

  return (
    <div className={styles['sort-select']}>
      <span className={styles['sort-select__label']}>Сортировка:</span>

      <div className={styles['sort-select__dropdown']}>
        <button
          type="button"
          className={`${styles['sort-select__trigger']} ${
            isOpen ? styles['sort-select__trigger--open'] : ''
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span>{currentOption.label}</span>
          <span className={styles['sort-select__arrow']}></span>
        </button>

        {isOpen && (
          <div className={styles['sort-select__menu']} role="listbox">
            {sortOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={sortOption === option.id}
                className={`${styles['sort-select__option']} ${
                  sortOption === option.id ? styles['sort-select__option--selected'] : ''
                }`}
                onClick={() => handleOptionClick(option.id)}
              >
                {option.label}

                {sortOption === option.id && (
                  <span className={styles['sort-select__check']}>✓</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SortSelect;
