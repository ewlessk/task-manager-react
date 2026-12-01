
import SortSelect from './SortSelect/SortSelect'
import Search from './Search/Search'
import Filters from './Filters/Filters'
import TaskItems from './TaskItems/TaskItems'

const TaskList = () => (
    <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-color)] p-5 md:p-6 mb-5 shadow-lg">
        <h2 className="text-lg font-semibold text-[var(--text-color)] mb-5">
            Список задач
        </h2>

        <SortSelect />
        <Search />

        <Filters />

        <div className="min-h-[200px]">
            <TaskItems />
            <p id="empty-message" className="py-4 text-center text-[var(--muted-color)]" hidden>
                Задач пока нет
            </p>
        </div>

        <button
            id="reset-button"
            type="button"
            className="mt-4 rounded-xl border border-[var(--border-color)] px-4 py-2 text-sm text-[var(--text-color)] transition hover:border-[var(--accent-color)] hover:bg-[var(--primary-color)]"
        >
            Сбросить
        </button>
    </section>
)

export default TaskList
