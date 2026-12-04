import './Search.scss'

const Search = () => (
    <div className="search">
        <label
            htmlFor="search-input"
            className="search__label text-sm font-medium"
        >
            Поиск задач:
        </label>

        <input
            id="search-input"
            type="text"
            placeholder="Найти задачу..."
            className="search__input w-full mt-2 px-4 py-3"
        />
    </div>
)

export default Search