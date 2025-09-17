import { useState, useRef, useEffect } from 'react'
import ChevronDown from '../assets/icons/chevron-down.svg'

interface DropdownProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[]
  title: string
  value: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setSelectedValue: (value: any) => void
  selectedValue: string | null
  placeholder: string
  disabled?: boolean
  className?: string
}

const Dropdown = ({
  data,
  title,
  value,
  setSelectedValue,
  selectedValue,
  placeholder,
  disabled = false,
  className = '',
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [buttonWidth, setButtonWidth] = useState<number | undefined>()
  const dropdownRef = useRef<HTMLDivElement>(null)
  const ulRef = useRef<HTMLUListElement>(null)

  // Calculate the width of the options container and apply it to button by default
  useEffect(() => {
    if (ulRef.current && data.length > 0) {
      // Temporarily make the dropdown visible but off-screen to measure
      const ul = ulRef.current
      ul.style.visibility = 'hidden'
      ul.style.position = 'absolute'
      ul.style.top = '-9999px'
      ul.style.maxHeight = 'none'
      ul.style.opacity = '1'

      const rect = ul.getBoundingClientRect()
      setButtonWidth(rect.width)

      // Reset styles
      ul.style.visibility = ''
      ul.style.position = ''
      ul.style.top = ''
      ul.style.maxHeight = ''
      ul.style.opacity = ''
    }
  }, [data])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen)
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSelect = (selectedItem: any) => {
    setSelectedValue(selectedItem[value])
    setIsOpen(false)
  }

  const getDisplayText = () => {
    if (selectedValue) {
      const selectedItem = data.find(item => item[value] === selectedValue)
      return selectedItem ? selectedItem[title] : placeholder
    }
    return placeholder
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        className={`py-[9px] border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium justify-center w-max
          ${
            disabled
              ? 'border-gray-300 text-gray-400 cursor-not-allowed opacity-50'
              : 'border-primary text-primary hover:bg-gray-50'
          }`}
        onClick={handleToggle}
        disabled={disabled}
        style={{ width: buttonWidth ? `${buttonWidth}px` : 'max-content' }}
      >
        {getDisplayText()}
        <img
          src={ChevronDown}
          className={`transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          alt="Chevron"
        />
      </button>

      <div
        className={`absolute top-full left-0 z-50 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul
          ref={ulRef}
          className='flex flex-col rounded-[20px] shadow-lg bg-white mt-2 py-5 min-w-max'
        >
          {data.map((item) => (
            <li
              key={item[value]}
              onClick={() => handleSelect(item)}
              className='flex items-center gap-3 px-5 py-2 hover:bg-gray-100 cursor-pointer whitespace-nowrap'
            >
              <span className='relative w-5 h-5'>
                <input
                  type='radio'
                  name={`dropdown-${value}`}
                  checked={selectedValue === item[value]}
                  onChange={() => handleSelect(item)}
                  className='appearance-none w-full h-full rounded-full border-2 border-primary checked:border-primary checked:bg-white cursor-pointer'
                />
                <span
                  className={`
                    pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5
                    rounded-full bg-primary transform -translate-x-1/2 -translate-y-1/2
                    transition-opacity duration-200 ease-in-out
                    ${
                      selectedValue === item[value]
                        ? 'opacity-100'
                        : 'opacity-0'
                    }
                  `}
                />
              </span>
              <span className='text-gray-800'>{item[title]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Dropdown
