import styles from './StatItem.module.scss';

const StatItem = ({ title, value }) => (
  <li className={`${styles['stat-item']} p-4`}>
    <span className={`${styles['stat-item__label']}`}>{title}</span>

    <span className={`${styles['stat-item__value']} block mt-2`}>{value}</span>
  </li>
);

export default StatItem;
