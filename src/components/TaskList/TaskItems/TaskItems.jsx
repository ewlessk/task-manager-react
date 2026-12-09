import TaskItem from '../../TaskItem/TaskItem';
import styles from './TaskItems.module.scss';

const TaskItems = ({ data, setData, sortOption }) => {
  const sortedData = [...data].sort((a, b) => {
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
      {sortedData.map((task) => (
        <TaskItem key={task.id} task={task} setData={setData} />
      ))}
    </ul>
  );
};

export default TaskItems;
