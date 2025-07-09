interface DropdownProps {
  openDropdown: boolean
  data: any[]
  title: string
  value: string
  setSelectedValue: (value: any) => void
  selectedValue: string | null
}

const Dropdown = ({
  openDropdown,
  data,
  title,
  value,
  setSelectedValue,
  selectedValue,
}: DropdownProps) => {
  return (
    <div
      className={`overflow-hidden transition-all duration-300 ease-in-out ${
        openDropdown ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
      }`}
    >
      <ul className='flex flex-col rounded-[20px] shadow bg-white mt-2 py-5'>
        {data.map((region) => (
          <li
            key={region[value]}
            onClick={() => setSelectedValue(region[value])}
            className='flex items-center gap-3 px-5 py-2 hover:bg-gray-100 cursor-pointer'
          >
            <span className='relative w-5 h-5'>
              <input
                type='radio'
                name='region'
                checked={selectedValue === region[value]}
                onChange={() => setSelectedValue(region[value])}
                className='appearance-none w-full h-full rounded-full border-2 border-primary checked:border-primary checked:bg-white cursor-pointer'
              />
              <span
                className={`
                      pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5
                      rounded-full bg-primary transform -translate-x-1/2 -translate-y-1/2
                      transition-opacity duration-200 ease-in-out
                      ${
                        selectedValue === region[value]
                          ? 'opacity-100'
                          : 'opacity-0'
                      }
                    `}
              />
            </span>
            <span className='text-gray-800'>{region[title]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Dropdown
