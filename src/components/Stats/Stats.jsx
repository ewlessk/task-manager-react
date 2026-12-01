
import StatItem from './StatItem/StatItem'
import './Stats.scss'

const Stats = () => (
    <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-color)] p-5 md:p-6 mb-5 shadow-lg">
        <h2 className="text-lg font-semibold text-[var(--text-color)] mb-5">
            Статистика
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatItem title="Всего задач:" value={0} />
            <StatItem title="Выполнено:" value={0} />
            <StatItem title="Осталось:" value={0} />
        </ul>
    </section>
)

export default Stats
