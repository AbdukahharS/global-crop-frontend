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
import Dropdown from '../components/Dropdown'
import YieldIcon from '../assets/icons/cart-color.svg'
import Scanner from '../assets/icons/scanner-color.svg'
import api from '../api/axios'
import type { Region, District } from '../types'
import { processRegions, processDistricts } from '../utils/regions'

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
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [selectedYear, setSelectedYear] = useState<string | null>('2025')
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null)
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

        setRegions(processRegions(regionsRes.data.data))
      } catch (error: unknown) {
        console.error(error)
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        toast.error(errorMessage)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    const fetchDistricts = async (region_soato: string) => {
      try {
        const regionsRes = await api(`/regions/${region_soato}/districts`)

        setDistricts(processDistricts(regionsRes.data.data))
      } catch (error: unknown) {
        console.error(error)
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        toast.error(errorMessage)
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
        <Dropdown
          data={regions}
          setSelectedValue={setSelectedRegion}
          selectedValue={selectedRegion}
          title='name'
          value='soato'
          placeholder={t('Yield.regionListTitle')}
        />
        <Dropdown
          data={districts}
          setSelectedValue={setSelectedDistrict}
          selectedValue={selectedDistrict}
          value='soato'
          title='name'
          placeholder={t('Yield.districtListTitle')}
          disabled={!selectedRegion}
        />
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
        <Dropdown
          data={[{ year: '2023' }, { year: '2024' }, { year: '2025' }]}
          setSelectedValue={setSelectedYear}
          selectedValue={selectedYear}
          title='year'
          value='year'
          placeholder='2025'
        />
        <Dropdown
          data={months}
          setSelectedValue={setSelectedMonth}
          selectedValue={selectedMonth}
          title='month'
          value='month'
          placeholder={t('Months.march')}
        />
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
