const TaskList = () => {
    return (

        <section
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-color)] p-5 md:p-6 mb-5 shadow-lg"
        >
            <h2 className="text-lg font-semibold text-[var(--text-color)] mb-5">
                Список задач
            </h2>
            <div
                className="mb-4 w-full rounded-xl border border-[var(--border-color)] bg-[#141114] px-4 py-3 text-[var(--text-color)] placeholder:text-[#777078] outline-none transition focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20"
            >
                <label htmlFor="sort-select">Сортировка:</label>
                <select id="sort-select">
                    <option value="default">Без сортировки</option>
                    <option value="alphabetical">По алфавиту А–Я</option>
                    <option value="status">Сначала активные</option>
                </select>
            </div>
            <input
                id="search-input"
                type="search"
                placeholder="Поиск по названию"
                className="mb-4 w-full rounded-xl border border-[var(--border-color)] bg-[#141114] px-4 py-3 text-[var(--text-color)] placeholder:text-[#777078] outline-none transition focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20"
            />

            <fieldset
                id="filters"
                aria-label="Фильтр задач"
                className="mb-4 flex flex-wrap gap-2"
            >
                <label className="cursor-pointer">
                    <input type="radio" name="filter" value="all" className="peer sr-only" checked />
                    <span className="block rounded-xl border border-[#4a3a40] bg-[#151215] px-4 py-2 text-sm text-[var(--text-color)] transition hover:border-[var(--accent-color)] peer-checked:border-[var(--accent-color)] peer-checked:bg-[var(--primary-color)] peer-focus-visible:border-[var(--accent-color)]">
                        Все
                    </span>
                </label>

                <label className="cursor-pointer">
                    <input type="radio" name="filter" value="active" className="peer sr-only" />
                    <span className="block rounded-xl border border-[#4a3a40] bg-[#151215] px-4 py-2 text-sm text-[var(--text-color)] transition hover:border-[var(--accent-color)] peer-checked:border-[var(--accent-color)] peer-checked:bg-[var(--primary-color)] peer-focus-visible:border-[var(--accent-color)]">
                        Активные
                    </span>
                </label>

                <label className="cursor-pointer">
                    <input type="radio" name="filter" value="completed" className="peer sr-only" />
                    <span className="block rounded-xl border border-[#4a3a40] bg-[#151215] px-4 py-2 text-sm text-[var(--text-color)] transition hover:border-[var(--accent-color)] peer-checked:border-[var(--accent-color)] peer-checked:bg-[var(--primary-color)] peer-focus-visible:border-[var(--accent-color)]">
                        Выполненные
                    </span>
                </label>
            </fieldset>

            <div className="min-h-[200px]">
                <ul id="task-list" className="space-y-3"></ul>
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
}

export default TaskList