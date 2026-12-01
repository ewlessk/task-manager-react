const Stats = () => {
    return (
        <section
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-color)] p-5 md:p-6 mb-5 shadow-lg"
        >
            <h2 className="text-lg font-semibold text-[var(--text-color)] mb-5">
                Статистика
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <li
                    className="rounded-xl border border-[var(--border-color)] bg-[#151215] p-4 text-sm text-[var(--muted-color)]"
                >
                    Всего задач:
                    <span
                        id="stats-total"
                        className="block mt-2 text-2xl font-bold text-[var(--text-color)]"
                    >0
                    </span>
                </li>
                <li
                    className="rounded-xl border border-[var(--border-color)] bg-[#151215] p-4 text-sm text-[var(--muted-color)]"
                >
                    Выполнено:
                    <span
                        id="stats-completed"
                        className="block mt-2 text-2xl font-bold text-[var(--text-color)]"
                    >0
                    </span>
                </li>
                <li
                    className="rounded-xl border border-[var(--border-color)] bg-[#151215] p-4 text-sm text-[var(--muted-color)]"
                >
                    Осталось:
                    <span
                        id="stats-active"
                        className="block mt-2 text-2xl font-bold text-[var(--text-color)]"
                    >0
                    </span>
                </li>
            </ul>
        </section>
    )
}

export default Stats