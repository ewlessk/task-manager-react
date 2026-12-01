const SortSelect = () => (
    <div className="mb-4 w-full rounded-xl border border-[var(--border-color)] bg-[#141114] px-4 py-3 text-[var(--text-color)]">
        <label htmlFor="sort-select">Сортировка:</label>
        <select id="sort-select">
            <option value="default">Без сортировки</option>
            <option value="alphabetical">По алфавиту А–Я</option>
            <option value="status">Сначала активные</option>
        </select>
    </div>
)
export default SortSelect