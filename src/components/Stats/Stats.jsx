import StatItem from './StatItem/StatItem';
import styles from './Stats.module.scss';

const Stats = (props) => (
  <section className={`${styles['stats']} p-5 md:p-6 mb-5 shadow-lg`}>
    <h2 className={`${styles['stats__title']} text-lg font-semibold mb-5`}>Статистика</h2>

    <ul className={`${styles['stats__list']} grid grid-cols-1 sm:grid-cols-3 gap-3`}>
      <StatItem title="Всего задач:" value={props.data.length} />
      <StatItem title="Выполнено:" value={props.data.filter((task) => task.completed).length} />
      <StatItem title="Осталось:" value={props.data.filter((task) => !task.completed).length} />
    </ul>
  </section>
);

export default Stats;
