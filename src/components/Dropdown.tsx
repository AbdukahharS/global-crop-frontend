interface DropdownProps {
    openDropdown: boolean;
    regions: string[];
    setSelectedRegion: (region: string) => void;
    selectedRegion: string | null;
}

const Dropdown = ({openDropdown, regions, setSelectedRegion, selectedRegion}: DropdownProps) => {
  return (
    <div
      className={`overflow-hidden transition-all duration-300 ease-in-out ${
        openDropdown ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}
    >
      <ul className='flex flex-col rounded-[20px] shadow w-56 bg-white mt-2 py-5'>
        {regions.map((region) => (
          <li
            key={region}
            onClick={() => setSelectedRegion(region)}
            className='flex items-center gap-3 px-5 py-2 hover:bg-gray-100 cursor-pointer'
          >
            <span className='relative w-5 h-5'>
              <input
                type='radio'
                name='region'
                checked={selectedRegion === region}
                onChange={() => setSelectedRegion(region)}
                className='appearance-none w-full h-full rounded-full border-2 border-primary checked:border-primary checked:bg-white cursor-pointer'
              />
              <span
                className={`
                      pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5
                      rounded-full bg-primary transform -translate-x-1/2 -translate-y-1/2
                      transition-opacity duration-200 ease-in-out
                      ${selectedRegion === region ? 'opacity-100' : 'opacity-0'}
                    `}
              />
            </span>
            <span className='text-gray-800'>{region}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Dropdown
