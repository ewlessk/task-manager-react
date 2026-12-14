import { useContext, useState } from 'react';

import { createId } from '../../utils/createId';
import styles from './TaskForm.module.scss';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const { setData } = useContext(TaskContext);

  const addTask = (newTask) => {
    setData((prevData) => [newTask, ...prevData]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    addTask({
      id: createId(),
      title: title.trim(),
      completed: false,
    });

    setTitle('');
  };

  return (
    <section className={`${styles['task-form']} p-5 md:p-6 mb-5 shadow-lg`}>
      <h2 className={`${styles['task-form__title']} text-lg font-semibold mb-5`}>Новая задача</h2>

      <form
        id="task-form"
        className={`${styles['task-form__form']} flex flex-col gap-3`}
        onSubmit={handleSubmit}
      >
        <label htmlFor="task-input" className={`${styles['task-form__label']} text-sm font-medium`}>
          Название задачи
        </label>

        <div className={`${styles['task-form__fields']} flex flex-col sm:flex-row gap-3`}>
          <input
            id="task-input"
            type="text"
            placeholder="Что нужно сделать?"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={`${styles['task-form__input']} w-full min-w-0 flex-1 px-4 py-3`}
          />

          <button
            type="submit"
            className={`${styles['task-form__button']} px-6 py-3 font-semibold`}
          >
            Добавить
          </button>
        </div>

        <p id="form-error" className={`${styles['task-form__error']} text-sm`} hidden></p>
      </form>
    </section>
  );
};

export default TaskForm;
