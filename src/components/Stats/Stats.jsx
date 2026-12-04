import StatItem from './StatItem/StatItem'
import './Stats.scss'

const Stats = () => (
    <section className="stats p-5 md:p-6 mb-5 shadow-lg">
        <h2 className="stats__title text-lg font-semibold mb-5">
            Статистика
        </h2>

        <ul className="stats__list grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatItem title="Всего задач:" value={0} />
            <StatItem title="Выполнено:" value={0} />
            <StatItem title="Осталось:" value={0} />
        </ul>
    </section>
)

export default Stats