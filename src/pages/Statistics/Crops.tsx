import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
import PieChart from '../../assets/icons/pie-chart-color.svg'
import ChevronRight from '../../assets/icons/chevron-right.svg'
import ChevronDown from '../../assets/icons/chevron-down.svg'
import Dropdown from '../../components/Dropdown'
import type { Region, District } from '../../types'
import api from '../../api/axios'

const Crops = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [openDropdown, setOpenDropdown] = useState(false)
  const [openDistrictDropdown, setOpenDistrictDropdown] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [regions, setRegions] = useState<Region[]>([])
  const [districts, setDistricts] = useState<District[]>([])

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
        <img src={PieChart} alt='Pie Chart' />
        {t('Statistics.title')}
      </div>

      <div className='flex flex-row items-center gap-4 text-xl font-semibold text-primary mt-9'>
        <Link className='opacity-50' to='/statistics'>
          {t('Breadcrumbs.statistics')}
        </Link>
        <img src={ChevronRight} />
        <span>{t('Breadcrumbs.wheat')}</span>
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
            value='soato'
            title='name'
            setSelectedValue={setSelectedRegion}
            selectedValue={selectedRegion}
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
            title='name'
            value='soato'
            setSelectedValue={setSelectedDistrict}
            selectedValue={selectedDistrict}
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
      <div className='bg-white rounded-[20px] p-8 mt-11'></div>
    </div>
  )
}

export default Crops
