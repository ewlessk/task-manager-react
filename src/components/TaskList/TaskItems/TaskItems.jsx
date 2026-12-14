import { useContext } from 'react';

import { TaskContext } from '../../../context/TaskContext';
import TaskItem from '../../TaskItem/TaskItem';
import styles from './TaskItems.module.scss';

const TaskItems = ({ sortOption, searchTerm, filterOption }) => {
  const { data, setData } = useContext(TaskContext);

  const filteredData = data.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterOption === 'all' ||
      (filterOption === 'active' && !task.completed) ||
      (filterOption === 'completed' && task.completed);

    return matchesSearch && matchesFilter;
  });

  const sortedData = [...filteredData].sort((a, b) => {
    if (sortOption === 'alphabetical') {
      return a.title.localeCompare(b.title);
    } else if (sortOption === 'status') {
      return a.completed - b.completed;
    } else {
      return 0;
    }
  });

  return (
    <ul className={`${styles['task-items']}`}>
      {sortedData.length === 0 && (
        <li id="empty-message" className={`${styles['task-items__empty']} py-4 text-center`}>
          Задач пока нет
        </li>
      )}
      {sortedData.map((task) => (
        <TaskItem key={task.id} task={task} setData={setData} />
      ))}
    </ul>
  );
};

export default TaskItems;
