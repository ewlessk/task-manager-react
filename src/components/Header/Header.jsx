
import './Header.scss'

const Header = () => (
    <header className="max-w-2xl mx-auto px-6 pt-12 pb-8 text-center">
        <h1 className="text-[32px] font-bold">
            Task Manager
        </h1>

        <p className="mt-3 text-sm md:text-base text-[var(--muted-color)]">
            Приложение для управления задачами
        </p>

        <p className="...">
            Всего задач:
            <span className="font-bold text-[var(--primary-color)]">0</span>
        </p>
    </header>
)

export default Header
