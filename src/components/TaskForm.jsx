
function TaskForm() {
    return (
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-color)] p-5 md:p-6 mb-5 shadow-lg">
            <h2 className="text-lg font-semibold text-[var(--text-color)] mb-5">
                Новая задача
            </h2>

            <form id="task-form" className="flex flex-col gap-3">
                <label
                    htmlFor="task-input"
                    className="text-sm font-medium text-[var(--muted-color)]"
                >
                    Название задачи
                </label>

                <div className="flex flex-col sm:flex-row gap-3">
                    <input
                        id="task-input"
                        type="text"
                        placeholder="Что нужно сделать?"
                        className="w-full min-w-0 flex-1 rounded-xl border border-[var(--border-color)] bg-[#141114] px-4 py-3 text-[var(--text-color)] placeholder:text-[#777078] outline-none transition focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20"
                    />

                    <button
                        type="submit"
                        className="rounded-xl bg-[var(--primary-color)] px-6 py-3 font-semibold text-white transition duration-200 hover:bg-[var(--accent-color)] active:scale-95"
                    >
                        Добавить
                    </button>
                </div>

                <p id="form-error" className="text-sm text-[#d76a78]" hidden></p>
            </form>
        </section>
    )
}

export default TaskForm
