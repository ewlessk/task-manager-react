import { useState } from 'react';

import Filters from './Filters/Filters';
import Search from './Search/Search';
import SortSelect from './SortSelect/SortSelect';
import TaskItems from './TaskItems/TaskItems';
import styles from './TaskList.module.scss';

const TaskList = ({ data, setData }) => {
  const [sortOption, setSortOption] = useState('default');

  return (
    <section className={`${styles['task-list']} p-5 md:p-6 mb-5 shadow-lg`}>
      <h2 className={`${styles['task-list__title']} text-lg font-semibold mb-5`}>Список задач</h2>

      <div className={`${styles['task-list__controls']} flex flex-col gap-4`}>
        <SortSelect sortOption={sortOption} setSortOption={setSortOption} />
        <Search />
        <Filters />
      </div>

      <div className={`${styles['task-list__content']} min-h-[200px]`}>
        <TaskItems data={data} setData={setData} sortOption={sortOption} />

        <p id="empty-message" className={`${styles['task-list__empty']} py-4 text-center`} hidden>
          Задач пока нет
        </p>
      </div>

      <button
        id="reset-button"
        type="button"
        className={`${styles['task-list__reset']} mt-4 px-4 py-2 text-sm`}
      >
        Сбросить
      </button>
    </section>
  );
};

export default TaskList;
