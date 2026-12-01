import './StatItem.scss'

const StatItem = ({ title, value }) => (
    <li className="rounded-xl border border-[var(--border-color)] bg-[#151215] p-4 text-sm text-[var(--muted-color)]">
        {title}
        <span className="block mt-2 text-2xl font-bold text-[var(--text-color)]">
            {value}
        </span>
    </li>
)

export default StatItem