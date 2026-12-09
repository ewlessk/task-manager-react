import styles from './TaskItem.module.scss';

const TaskItem = ({ task, setData }) => {
  const handleDelete = () => {
    setData((prevData) => prevData.filter((t) => t.id !== task.id));
  };

  const handleToggleComplete = () => {
    setData((prevData) =>
      prevData.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)),
    );
  };

  return (
    <li
      className={`${styles['task-item']} p-4 rounded-xl border flex items-center justify-between gap-4 ${
        task.completed ? styles['task-item--completed'] : ''
      }`}
    >
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggleComplete}
          aria-label={`Выполнить задачу: ${task.title}`}
        />

        <span className={`${styles['task-item__title']} text-[var(--text-color)]`}>
          {task.title}
        </span>
      </div>

      <button
        type="button"
        className={`${styles['task-item__delete']} px-4 py-2 text-sm`}
        onClick={handleDelete}
      >
        Удалить
      </button>
    </li>
  );
};

export default TaskItem;
