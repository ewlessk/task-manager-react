import './Filters.scss';

const Filters = ({ filterOption, setFilterOption }) => (
  <div className="filters flex flex-wrap gap-2">
    <button
      type="button"
      className={`filters__button ${filterOption === 'all' ? 'filters__button--active' : ''} px-4 py-2 text-sm`}
      data-filter="all"
      onClick={() => setFilterOption('all')}
    >
      Все
    </button>

    <button
      type="button"
      className={`filters__button ${filterOption === 'active' ? 'filters__button--active' : ''} px-4 py-2 text-sm`}
      data-filter="active"
      onClick={() => setFilterOption('active')}
    >
      Активные
    </button>

    <button
      type="button"
      className={`filters__button ${filterOption === 'completed' ? 'filters__button--active' : ''} px-4 py-2 text-sm`}
      data-filter="completed"
      onClick={() => setFilterOption('completed')}
    >
      Выполненные
    </button>
  </div>
);

export default Filters;
