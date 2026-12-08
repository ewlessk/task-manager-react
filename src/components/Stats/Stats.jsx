import StatItem from './StatItem/StatItem'
import './Stats.scss'

const Stats = (props) => (
    <section className="stats p-5 md:p-6 mb-5 shadow-lg">
        <h2 className="stats__title text-lg font-semibold mb-5">
            Статистика
        </h2>

        <ul className="stats__list grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StatItem title="Всего задач:" value={props.tasks.length} />
            <StatItem title="Выполнено:" value={props.tasks.filter(task => task.completed).length} />
            <StatItem title="Осталось:" value={props.tasks.filter(task => !task.completed).length} />
        </ul>
    </section>
)

export default Stats