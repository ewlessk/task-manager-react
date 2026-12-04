import SortSelect from './SortSelect/SortSelect'
import Search from './Search/Search'
import Filters from './Filters/Filters'
import TaskItems from './TaskItems/TaskItems'

import './TaskList.scss'

const TaskList = () => (
    <section className="task-list p-5 md:p-6 mb-5 shadow-lg">
        <h2 className="task-list__title text-lg font-semibold mb-5">
            Список задач
        </h2>

        <div className="task-list__controls flex flex-col gap-4">
            <SortSelect />
            <Search />
            <Filters />
        </div>

        <div className="task-list__content min-h-[200px]">
            <TaskItems />

            <p
                id="empty-message"
                className="task-list__empty py-4 text-center"
                hidden
            >
                Задач пока нет
            </p>
        </div>

        <button
            id="reset-button"
            type="button"
            className="task-list__reset mt-4 px-4 py-2 text-sm"
        >
            Сбросить
        </button>
    </section>
)

export default TaskList