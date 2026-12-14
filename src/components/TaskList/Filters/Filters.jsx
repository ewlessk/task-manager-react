import styles from './Filters.module.scss';

const Filters = ({ filterOption, setFilterOption }) => (
  <div className={`${styles['filters']} flex flex-wrap gap-2`}>
    <button
      type="button"
      className={`${styles['filters__button']} ${filterOption === 'all' ? `${styles['filters__button--active']}` : ''} px-4 py-2 text-sm`}
      data-filter="all"
      onClick={() => setFilterOption('all')}
    >
      Все
    </button>

    <button
      type="button"
      className={`${styles['filters__button']} ${filterOption === 'active' ? `${styles['filters__button--active']}` : ''} px-4 py-2 text-sm`}
      data-filter="active"
      onClick={() => setFilterOption('active')}
    >
      Активные
    </button>

    <button
      type="button"
      className={`${styles['filters__button']} ${filterOption === 'completed' ? `${styles['filters__button--active']}` : ''} px-4 py-2 text-sm`}
      data-filter="completed"
      onClick={() => setFilterOption('completed')}
    >
      Выполненные
    </button>
  </div>
);

export default Filters;
