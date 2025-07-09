import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import ChevronDown from '../assets/icons/chevron-down.svg'
import Dropdown from '../components/Dropdown'
import Document from '../assets/icons/reports-color.svg'
import ChevronRightWhite from '../assets/icons/chevron-right-white.svg'
import type { Region, District } from '../types'
import api from '../api/axios'
import { toast } from 'sonner'

const Reports = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [openFilter, setOpenFilter] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openDistrictDropdown, setOpenDistrictDropdown] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [regions, setRegions] = useState<Region[]>([])
  const [districts, setDistricts] = useState<District[]>([])

  const handleClick = () => {
    navigate('/statistics/crops/farmer')
  }

  const filters = [
    t('Reports.filterWellPlanted'),
    t('Reports.filterPoorlyPlanted'),
    t('Reports.filterMediumPlanted'),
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
        <img src={Document} alt='Pie Chart' />
        {t('Reports.title')}
      </div>
      <div className='flex flex-row mt-11 bg-white items-center gap-16 rounded-r-full w-fit'>
        <button
          className='bg-primary text-white flex flex-row gap-5 font-semibold py-3 px-14 rounded-full'
          onClick={() => setOpenFilter(!openFilter)}
        >
          {t('Reports.filterButton')}{' '}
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
            {t('Reports.regionList')}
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
            {t('Reports.districtList')}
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
          placeholder={t('Reports.farmerInnPlaceholder')}
        />
        <button
          className='bg-accent py-2.5 text-white rounded-full px-10 font-semibold'
          onClick={handleClick}
        >
          {t('Reports.searchButton')}
        </button>
      </div>
      <div className='bg-white rounded-[40px] p-6 mt-8'>
        <div className='border border-primary rounded-[30px] py-8 px-7 flex flex-col gap-3'>
          <div className='flex flex-row items-center mb-4 gap-3'>
            <div className='w-60 py-4 border border-primary text-center rounded-xl'>
              {t('Reports.tableId')}
            </div>
            <div className='py-4 border border-primary text-center rounded-xl flex-1'>
              {t('Reports.tableName')}
            </div>
            <div className='w-60 py-4 border border-primary text-center rounded-xl'>
              {t('Reports.tableExport')}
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
                  {t('Reports.downloadFile')}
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
