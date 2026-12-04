import './SortSelect.scss'

const SortSelect = () => (
    <div className="sort-select">
        <label
            htmlFor="sort-select"
            className="sort-select__label text-sm font-medium"
        >
            Сортировка:
        </label>

        <select
            id="sort-select"
            className="sort-select__input w-full mt-2 px-4 py-3"
            defaultValue="default"
        >
            <option value="default">По умолчанию</option>
            <option value="alphabetical">По алфавиту</option>
            <option value="status">По статусу</option>
        </select>
    </div>
)

export default SortSelect