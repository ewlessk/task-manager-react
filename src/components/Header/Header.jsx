import './Header.scss'

const Header = () => (
    <header className="header max-w-2xl mx-auto px-6 pt-12 pb-8 text-center">
        <h1 className="header__title text-[32px] font-bold">
            Task Manager
        </h1>

        <p className="header__description mt-3 text-sm md:text-base">
            Приложение для управления задачами
        </p>

        <p className="header__total mt-5">
            Всего задач:
            <span className="header__count"> 0</span>
        </p>
    </header>
)

export default Header