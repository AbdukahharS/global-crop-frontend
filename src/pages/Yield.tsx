import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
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
import api from '../api/axios'
import type { Region, District } from '../types'

// Data arrays moved inside component to use translations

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
  const { t } = useTranslation()
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openDistrictDropdown, setOpenDistrictDropdown] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [regions, setRegions] = useState<Region[]>([])
  const [districts, setDistricts] = useState<District[]>([])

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
        <img src={YieldIcon} alt='Cart Icon' />
        {t('Yield.title')}
      </div>
      <h2 className='text-primary font-montserrat text-2xl font-semibold mt-11'>
        {t('Yield.subtitle')}
      </h2>
      <div className='flex flex-row gap-7 mt-11 items-start'>
        <div className='flex flex-col gap-3'>
          <button
            className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary w-max'
            onClick={() => setOpenDropdown((prev) => !prev)}
          >
            {t('Yield.regionListTitle')}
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
            value='soat0'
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
            {t('Yield.districtListTitle')}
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
            value='soato'
            title='name'
          />
        </div>
      </div>
      <div className='flex flex-row items-center gap-3 font-montserrat font-bold text-primary text-xl mt-10'>
        <img src={Scanner} alt='Cart Icon' />
        {t('Yield.yieldTitle')}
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

export default Yield
