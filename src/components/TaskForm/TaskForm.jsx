
import './TaskForm.scss'
import { useState } from 'react'

const TaskForm = ({ setTasks }) => {
    const [title, setTitle] = useState('')

    const addTask = (newTask) => {
        setTasks(prevTasks => [...prevTasks, newTask])
    }
    const handleSubmit = (event) => {
        event.preventDefault()
        if (!title.trim()) {
            return
        }
        addTask({ title, completed: false })
        setTitle('')
    }
    return (
        <section className="task-form p-5 md:p-6 mb-5 shadow-lg">
            <h2 className="task-form__title text-lg font-semibold mb-5">
                Новая задача
            </h2>

            <form
                id="task-form"
                className="task-form__form flex flex-col gap-3"
                onSubmit={handleSubmit}
            >
                <label
                    htmlFor="task-input"
                    className="task-form__label text-sm font-medium"
                >
                    Название задачи
                </label>

                <div className="task-form__fields flex flex-col sm:flex-row gap-3">
                    <input
                        id="task-input"
                        type="text"
                        placeholder="Что нужно сделать?"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        className="task-form__input w-full min-w-0 flex-1 px-4 py-3"
                    />

                    <button
                        type="submit"
                        className="task-form__button px-6 py-3 font-semibold"
                    >
                        Добавить
                    </button>
                </div>

                <p
                    id="form-error"
                    className="task-form__error text-sm"
                    hidden
                ></p>
            </form>
        </section>
    )
}

export default TaskForm
