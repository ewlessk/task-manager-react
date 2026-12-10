import { useState } from 'react';

import Filters from './Filters/Filters';
import Search from './Search/Search';
import SortSelect from './SortSelect/SortSelect';
import TaskItems from './TaskItems/TaskItems';
import styles from './TaskList.module.scss';

const TaskList = ({ data, setData }) => {
  const [sortOption, setSortOption] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOption, setFilterOption] = useState('all');
  const handleReset = () => {
    setSortOption('default');
    setSearchTerm('');
    setFilterOption('all');
  };
  return (
    <section className={`${styles['task-list']} p-5 md:p-6 mb-5 shadow-lg`}>
      <h2 className={`${styles['task-list__title']} text-lg font-semibold mb-5`}>Список задач</h2>

      <div className={`${styles['task-list__controls']} flex flex-col gap-4`}>
        <SortSelect sortOption={sortOption} setSortOption={setSortOption} />
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Filters filterOption={filterOption} setFilterOption={setFilterOption} />
      </div>

      <div className={`${styles['task-list__content']} min-h-[200px]`}>
        <TaskItems
          data={data}
          setData={setData}
          sortOption={sortOption}
          searchTerm={searchTerm}
          filterOption={filterOption}
        />

        <p id="empty-message" className={`${styles['task-list__empty']} py-4 text-center`} hidden>
          Задач пока нет
        </p>
      </div>

      <button
        id="reset-button"
        type="button"
        className={`${styles['task-list__reset']} mt-4 px-4 py-2 text-sm`}
        onClick={handleReset}
      >
        Сбросить
      </button>
    </section>
  );
};

export default TaskList;
