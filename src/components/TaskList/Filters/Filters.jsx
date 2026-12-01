const Filters = () => (
    <fieldset
        id="filters"
        aria-label="Фильтр задач"
        className="mb-4 flex flex-wrap gap-2"
    >
        <label className="cursor-pointer">
            <input type="radio" name="filter" value="all" className="peer sr-only" defaultChecked />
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
)
export default Filters