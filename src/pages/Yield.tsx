import { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import ChevronDown from '../assets/icons/chevron-down.svg'
import Dropdown from '../components/Dropdown'
import YieldIcon from '../assets/icons/cart-color.svg'
import Scanner from '../assets/icons/scanner-color.svg'

const regions = ['Ташкент', 'Самарканд', 'Бухара']

const dataArea = [
  { name: 'Январь', value: 532000 },
  { name: 'Февраль', value: 2874000 },
  { name: 'Март', value: 948300 },
  { name: 'Апрель', value: 7312000 },
  { name: 'Май', value: 1245000 },
  { name: 'Июнь', value: 8640000 },
  { name: 'Июль', value: 675000 },
  { name: 'Август', value: 4592000 },
  { name: 'Сентябрь', value: 1098000 },
  { name: 'Октябрь', value: 3850000 },
  { name: 'Ноябрь', value: 276300 },
  { name: 'Декабрь', value: 9172000 },
]

const months = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
]

function formatNumberShort(value: number): string {
  const absValue = Math.abs(value)

  if (absValue >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`
  } else if (absValue >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  } else if (absValue >= 1_000) {
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}K`
  } else {
    return value.toString()
  }
}

const Yield = () => {
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openDistrictDropdown, setOpenDistrictDropdown] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)

  return (
    <div className='pb-20'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={YieldIcon} alt='Cart Icon' />
        Урожайность
      </div>
      <h2 className='text-primary font-montserrat text-2xl font-semibold mt-11'>
        Самый лучший урожай на площадь земли
      </h2>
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
      </div>
      <div className='flex flex-row items-center gap-3 font-montserrat font-bold text-primary text-xl mt-10'>
        <img src={Scanner} alt='Cart Icon' />
        Урожайность
      </div>
      <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart
            width={500}
            height={400}
            data={dataArea}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis type='number' tickFormatter={formatNumberShort} />
            <Tooltip />
            <Area
              type='monotone'
              dataKey='value'
              stroke='#2E7D32'
              fill='#2E7D3260'
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className='flex flex-row gap-7 mt-11 items-start'>
        <div className='flex flex-col gap-3'>
          <button
            className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary w-max'
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            2025
            <img
              src={ChevronDown}
              className={`transition-transform duration-300 ${
                openDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>
          <Dropdown
            openDropdown={openDropdown}
            regions={['2023', '2024', '2025']}
            setSelectedRegion={setSelectedRegion}
            selectedRegion={selectedRegion}
          />
        </div>
        <div className='flex flex-col gap-3'>
          <button
            className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary w-max'
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            Март
            <img
              src={ChevronDown}
              className={`transition-transform duration-300 ${
                openDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>
          <Dropdown
            openDropdown={openDropdown}
            regions={months}
            setSelectedRegion={setSelectedRegion}
            selectedRegion={selectedRegion}
          />
        </div>
      </div>
      <div className='mt-10 flex flex-row items-center gap-2.5 text-primary text-xl font-semibold'>
        <img src={Scanner} alt='Scanner icon' />
        Пшеница
      </div>
      <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart
            width={500}
            height={400}
            data={dataArea}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis type='number' tickFormatter={formatNumberShort} />
            <Tooltip />
            <Area
              type='monotone'
              dataKey='value'
              stroke='#2382FF'
              fill='#2382FF60'
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className='mt-10 flex flex-row items-center gap-2.5 text-primary text-xl font-semibold'>
        <img src={Scanner} alt='Scanner icon' />
        Кукуруза
      </div>
      <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart
            width={500}
            height={400}
            data={dataArea}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis type='number' tickFormatter={formatNumberShort} />
            <Tooltip />
            <Area
              type='monotone'
              dataKey='value'
              stroke='#F2FF03'
              fill='#F2FF0360'
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className='mt-10 flex flex-row items-center gap-2.5 text-primary text-xl font-semibold'>
        <img src={Scanner} alt='Scanner icon' />
        Хлопок
      </div>
      <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart
            width={500}
            height={400}
            data={dataArea}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='name' />
            <YAxis type='number' tickFormatter={formatNumberShort} />
            <Tooltip />
            <Area
              type='monotone'
              dataKey='value'
              stroke='#62CCFE'
              fill='#62CCFE60'
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Yield
