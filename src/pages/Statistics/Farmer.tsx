import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  PieChart,
  Pie,
  //   Sector,
  Cell,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import Dropdown from '../../components/Dropdown'
import PieChartIcon from '../../assets/icons/pie-chart-color.svg'
import ChevronRight from '../../assets/icons/chevron-right.svg'
import ChevronDown from '../../assets/icons/chevron-down.svg'
import ShieldStar from '../../assets/icons/shield-star-blue.svg'
import FarmerImg from '../../assets/farmer.png'
import Scanner from '../../assets/icons/scanner-color.svg'

const regions = ['Ташкент', 'Самарканд', 'Бухара']

const data = [
  { name: 'Кукуруза', value: 33 },
  { name: 'Пшеница', value: 38 },
  { name: 'Хлопок', value: 28 },
]

const dataArea = [
  { name: "Январь", value: 532000 },
  { name: "Февраль", value: 2874000 },
  { name: "Март", value: 948300 },
  { name: "Апрель", value: 7312000 },
  { name: "Май", value: 1245000 },
  { name: "Июнь", value: 8640000 },
  { name: "Июль", value: 675000 },
  { name: "Август", value: 4592000 },
  { name: "Сентябрь", value: 1098000 },
  { name: "Октябрь", value: 3850000 },
  { name: "Ноябрь", value: 276300 },
  { name: "Декабрь", value: 9172000 },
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

const COLORS = ['#62D3FE', '#E4FF19', '#529DFF']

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

const Farmer = () => {
  const navigate = useNavigate()
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openDistrictDropdown, setOpenDistrictDropdown] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)

  const handleClick = () => {
    navigate('/statistics/crops/farmer')
  }
  return (
    <div className='pb-20'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={PieChartIcon} alt='Pie Chart' />
        Статистика
      </div>
      <div className='flex flex-row items-center gap-4 text-xl font-semibold text-primary mt-9'>
        <Link className='opacity-50' to='/statistics'>
          Статистика
        </Link>
        <img src={ChevronRight} />
        <Link className='opacity-50' to='/statistics/crops'>
          Пшеница
        </Link>
        <img src={ChevronRight} />
        <span>Фермер</span>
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
      <div className='bg-white rounded-[20px] p-8 mt-11 flex flex-row gap-8 items-start justify-between'>
        <div className='max-w-xl'>
          <div className='flex flex-row items-center gap-5 mb-7'>
            <img
              src={FarmerImg}
              alt='Farmer Profile Picture'
              className='w-[52px] h-[52px] rounded-full'
            />
            <span className='font-semibold text-xl'>Гаибназаров Акбар</span>
            <img src={ShieldStar} alt='Shield Star Icon' />
          </div>
          <div className='flex flex-row text-lg font-medium gap-11'>
            <span>1 100 гектар</span>
            <span>
              5 000 000 х 6 000 000 м<sup>2</sup>
            </span>
          </div>
          <p className='text-xl mt-7'>
            Sorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos.
          </p>
          <button className='bg-accent font-semibold py-2 px-10 text-white rounded-full mt-7'>
            Узнать больше
          </button>
        </div>
        <div className='border border-primary rounded-xl w-[462px] h-[300px] p-2.5'>
          <ResponsiveContainer width='100%' height='100%'>
            <PieChart width={400} height={400}>
              <Pie
                data={data}
                cx='50%'
                cy='50%'
                labelLine={false}
                outerRadius={80}
                fill='#8884d8'
                dataKey='value'
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend
                align='right'
                layout='vertical'
                verticalAlign='middle'
                iconType='circle'
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className='border border-primary rounded-xl w-[462px] h-[300px] p-2.5'></div>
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

export default Farmer
