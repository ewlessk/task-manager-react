import './Filters.scss'

const Filters = () => (
    <div className="filters flex flex-wrap gap-2">
        <button
            type="button"
            className="filters__button filters__button--active px-4 py-2 text-sm"
            data-filter="all"
        >
            Все
        </button>

        <button
            type="button"
            className="filters__button px-4 py-2 text-sm"
            data-filter="active"
        >
            Активные
        </button>

        <button
            type="button"
            className="filters__button px-4 py-2 text-sm"
            data-filter="completed"
        >
            Выполненные
        </button>
    </div>
)

export default Filters