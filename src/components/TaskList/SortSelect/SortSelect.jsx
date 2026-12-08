
import { useState } from 'react'
import './SortSelect.scss'

const sortOptions = [
    { id: 'default', label: 'По умолчанию' },
    { id: 'alphabetical', label: 'По алфавиту' },
    { id: 'status', label: 'По статусу' },
]

const SortSelect = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedOption, setSelectedOption] = useState('default')

    const currentOption = sortOptions.find(
        (option) => option.id === selectedOption
    )

    const handleOptionClick = (id) => {
        setSelectedOption(id)
        setIsOpen(false)
    }

    return (
        <div className="sort-select">
            <span className="sort-select__label">
                Сортировка:
            </span>

            <div className="sort-select__dropdown">
                <button
                    type="button"
                    className={`sort-select__trigger ${isOpen ? 'sort-select__trigger--open' : ''
                        }`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-haspopup="listbox"
                >
                    <span>{currentOption.label}</span>

                    <span className="sort-select__arrow"></span>
                </button>

                {isOpen && (
                    <div
                        className="sort-select__menu"
                        role="listbox"
                    >
                        {sortOptions.map((option) => (
                            <button
                                key={option.id}
                                type="button"
                                role="option"
                                aria-selected={selectedOption === option.id}
                                className={`sort-select__option ${selectedOption === option.id
                                    ? 'sort-select__option--selected'
                                    : ''
                                    }`}
                                onClick={() => handleOptionClick(option.id)}
                            >
                                {option.label}

                                {selectedOption === option.id && (
                                    <span className="sort-select__check">
                                        ✓
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default SortSelect
