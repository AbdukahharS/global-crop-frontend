import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ChevronDown from '../assets/icons/chevron-down.svg'
import Dropdown from '../components/Dropdown'
import Document from '../assets/icons/reports-color.svg'
import ChevronRightWhite from '../assets/icons/chevron-right-white.svg'

const regions = ['Ташкент', 'Самарканд', 'Бухара']

const Reports = () => {
  const navigate = useNavigate()
  const [openFilter, setOpenFilter] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openDistrictDropdown, setOpenDistrictDropdown] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)

  const handleClick = () => {
    navigate('/statistics/crops/farmer')
  }

  const filters = ['Хорошо посаженные', 'Плохо посаженные', 'Средне посаженные']

  return (
    <div className='pb-20'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={Document} alt='Pie Chart' />
        Отчёты
      </div>
      <div className='flex flex-row mt-11 bg-white items-center gap-16 rounded-r-full w-fit'>
        <button
          className='bg-primary text-white flex flex-row gap-5 font-semibold py-3 px-14 rounded-full'
          onClick={() => setOpenFilter(!openFilter)}
        >
          Фильтры{' '}
          <img
            src={ChevronRightWhite}
            className={`transition-transform duration-300 ${
              openFilter ? 'rotate-180' : ''
            }`}
          />
        </button>
        <div
          className={`flex-row gap-36 ${openFilter ? 'flex mr-16' : 'hidden'}`}
        >
          {filters.map((filter, i) => (
            <div key={i} className='font-semibold'>
              {filter}
            </div>
          ))}
        </div>
      </div>
      <div className='flex flex-row gap-7 mt-11 items-start'>
        <div className='flex flex-col gap-3'>
          <button
            className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary w-max'
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            Список регионов
            <img
              src={ChevronDown}
              className={`transition-transform duration-300 ${
                openDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>
          <Dropdown
            openDropdown={openDropdown}
            regions={regions}
            setSelectedRegion={setSelectedRegion}
            selectedRegion={selectedRegion}
          />
        </div>
        <div className='flex flex-col gap-3'>
          <button
            className={`py-[9px] border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium w-max
            ${
              selectedRegion
                ? 'border-primary text-primary'
                : 'border-gray-300 text-gray-400 !cursor-not-allowed opacity-50'
            }`}
            onClick={() => {
              if (selectedRegion) setOpenDistrictDropdown((prev) => !prev)
            }}
            disabled={!selectedRegion}
          >
            Список районов
            <img
              src={ChevronDown}
              className={`transition-transform duration-300 ${
                openDistrictDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>
          <Dropdown
            openDropdown={openDistrictDropdown}
            regions={regions}
            setSelectedRegion={setSelectedDistrict}
            selectedRegion={selectedDistrict}
          />
        </div>
        <input
          type='text'
          className='py-[9px] border bg-white rounded-4xl px-7 font-medium border-primary text-primary min-w-sm'
          placeholder='ИНН  Фермера или кадастровый номер'
        />
        <button
          className='bg-accent py-2.5 text-white rounded-full px-10 font-semibold'
          onClick={handleClick}
        >
          Поиск
        </button>
      </div>
      <div className='bg-white rounded-[40px] p-6'>
        <div className='border border-primary rounded-[30px] py-8 px-7 flex flex-col gap-3'>
          <div className='flex flex-row items-center mb-4 gap-3'>
            <div className='w-60 py-4 border border-primary text-center rounded-xl'>
              ID
            </div>
            <div className='py-4 border border-primary text-center rounded-xl flex-1'>
              Название отчета
            </div>
            <div className='w-60 py-4 border border-primary text-center rounded-xl'>
              Экспорт
            </div>
          </div>
          {Array(14)
            .fill('')
            .map((_, ind) => (
              <div className='flex flex-row items-center gap-3' key={ind}>
                <div className='w-60 py-4 border border-primary text-center rounded-xl'>
                  2947
                </div>
                <div className='py-4 border border-primary text-center rounded-xl flex-1'>
                  Report_Tashkent
                </div>
                <button className='w-60 py-4 border border-primary text-center rounded-xl transition-colors duration-300 cursor-pointer hover:bg-primary hover:text-white'>
                  Скачать файл
                </button>
              </div>
            ))}
        </div>
        <div className='flex flex-row'></div>
      </div>
    </div>
  )
}

export default Reports
