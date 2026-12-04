import './StatItem.scss'

const StatItem = ({ title, value }) => (
    <li className="stat-item p-4">
        <span className="stat-item__label">
            {title}
        </span>

        <span className="stat-item__value block mt-2">
            {value}
        </span>
    </li>
)

export default StatItem