import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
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
import type { Region, District } from '../../types'
import api from '../../api/axios'
import { toast } from 'sonner'

// Data will be moved inside component to use translations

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
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openDistrictDropdown, setOpenDistrictDropdown] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [regions, setRegions] = useState<Region[]>([])
  const [districts, setDistricts] = useState<District[]>([])

  const data = [
    { name: t('Yield.corn'), value: 33 },
    { name: t('Yield.wheat'), value: 38 },
    { name: t('Yield.cotton'), value: 28 },
  ]

  const dataArea = [
    { name: t('Months.january'), value: 532000 },
    { name: t('Months.february'), value: 2874000 },
    { name: t('Months.march'), value: 948300 },
    { name: t('Months.april'), value: 7312000 },
    { name: t('Months.may'), value: 1245000 },
    { name: t('Months.june'), value: 8640000 },
    { name: t('Months.july'), value: 675000 },
    { name: t('Months.august'), value: 4592000 },
    { name: t('Months.september'), value: 1098000 },
    { name: t('Months.october'), value: 3850000 },
    { name: t('Months.november'), value: 276300 },
    { name: t('Months.december'), value: 9172000 },
  ]

  const months = [
    { month: t('Months.january') },
    { month: t('Months.february') },
    { month: t('Months.march') },
    { month: t('Months.april') },
    { month: t('Months.may') },
    { month: t('Months.june') },
    { month: t('Months.july') },
    { month: t('Months.august') },
    { month: t('Months.september') },
    { month: t('Months.october') },
    { month: t('Months.november') },
    { month: t('Months.december') },
  ]

  const handleClick = () => {
    navigate('/statistics/crops/farmer')
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const regionsRes = await api('/regions')

        setRegions(regionsRes.data.data)
      } catch (error: any) {
        console.error(error)
        toast.error(error?.message || error)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    const fetchDistricts = async (region_soato: string) => {
      try {
        const regionsRes = await api(`/regions/${region_soato}/districts`)

        setDistricts(regionsRes.data.data)
      } catch (error: any) {
        console.error(error)
        toast.error(error?.message || error)
      }
    }
    if (selectedRegion) {
      fetchDistricts(selectedRegion)
    }
  }, [selectedRegion])

  return (
    <div className='pb-20'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={PieChartIcon} alt='Pie Chart' />
        {t('Statistics.title')}
      </div>
      <div className='flex flex-row items-center gap-4 text-xl font-semibold text-primary mt-9'>
        <Link className='opacity-50' to='/statistics'>
          {t('Breadcrumbs.statistics')}
        </Link>
        <img src={ChevronRight} />
        <Link className='opacity-50' to='/statistics/crops'>
          {t('Breadcrumbs.wheat')}
        </Link>
        <img src={ChevronRight} />
        <span>{t('Breadcrumbs.farmer')}</span>
      </div>
      <div className='flex flex-row gap-7 mt-11 items-start'>
        <div className='flex flex-col gap-3'>
          <button
            className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary w-max'
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            {t('Statistics.regionListTitle')}
            <img
              src={ChevronDown}
              className={`transition-transform duration-300 ${
                openDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>
          <Dropdown
            openDropdown={openDropdown}
            data={regions}
            setSelectedValue={setSelectedRegion}
            selectedValue={selectedRegion}
            title='name'
            value='soato'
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
            {t('Statistics.districtListTitle')}
            <img
              src={ChevronDown}
              className={`transition-transform duration-300 ${
                openDistrictDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>
          <Dropdown
            openDropdown={openDistrictDropdown}
            data={districts}
            setSelectedValue={setSelectedDistrict}
            selectedValue={selectedDistrict}
            title='name'
            value='soato'
          />
        </div>
        <input
          type='text'
          className='py-[9px] border bg-white rounded-4xl px-7 font-medium border-primary text-primary min-w-sm'
          placeholder={t('Statistics.farmerInnPlaceholder')}
        />
        <button
          className='bg-accent py-2.5 text-white rounded-full px-10 font-semibold'
          onClick={handleClick}
        >
          {t('Statistics.searchButton')}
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
            <span>1 100 {t('Statistics.landArea')}</span>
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
            {t('Statistics.learnMore')}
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
            data={[{ year: '2023' }, { year: '2024' }, { year: '2025' }]}
            setSelectedValue={setSelectedRegion}
            selectedValue={selectedRegion}
            title='year'
            value='year'
          />
        </div>
        <div className='flex flex-col gap-3'>
          <button
            className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary w-max'
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            {t('Months.march')}
            <img
              src={ChevronDown}
              className={`transition-transform duration-300 ${
                openDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>
          <Dropdown
            openDropdown={openDropdown}
            data={months}
            setSelectedValue={setSelectedRegion}
            selectedValue={selectedRegion}
            title='month'
            value='month'
          />
        </div>
      </div>
      <div className='mt-10 flex flex-row items-center gap-2.5 text-primary text-xl font-semibold'>
        <img src={Scanner} alt='Scanner icon' />
        {t('Yield.wheat')}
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
        {t('Yield.corn')}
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
        {t('Yield.cotton')}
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
