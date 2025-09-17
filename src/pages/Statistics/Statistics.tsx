import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PieChart from '../../assets/icons/pie-chart-color.svg'
import BgLogo from '../../assets/bg-logo.svg'
import { useTranslation } from 'react-i18next'
import api from '../../api/axios'
import type { CropStatistics, StatisticsResponse } from '../../types'

const Statistics = () => {
  const { t, i18n } = useTranslation()
  const [cropData, setCropData] = useState<CropStatistics[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStatistics = async () => {
      setLoading(true)
      try {
        const response = await api.get<StatisticsResponse>('/statistics/')
        if (response.data.success) {
          setCropData(response.data.data.reverse())
        }
      } catch (error) {
        console.error('Failed to fetch statistics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStatistics()
  }, [i18n.language])

  const getStatisticValue = (
    crop: CropStatistics,
    field: keyof CropStatistics
  ): string => {
    const value = crop[field]
    if (typeof value === 'number') {
      return field.includes('percentage') ? `${value}%` : value.toLocaleString()
    }
    return String(value)
  }

  const renderSkeletonCard = () => (
    <div className='w-1/2'>
      <div className='py-2.5 border-primary border bg-gray-200 rounded-4xl px-20 font-semibold text-[26px] w-fit animate-pulse'>
        <div className='h-8 bg-gray-300 rounded w-24'></div>
      </div>
      <div className='bg-white/40 pt-3 px-12 pb-16 rounded-[40px] mt-7'>
        {Array.from({ length: 8 }).map((_, ind) => (
          <div
            key={ind}
            className={`font-medium text-xl mt-7 animate-pulse ${
              ind !== 7 && 'pb-7 border-b'
            }`}
          >
            <div className='h-6 bg-gray-300 rounded w-full'></div>
          </div>
        ))}
      </div>
    </div>
  )
  return (
    <>
      <div className='pr-16 pb-20 z-10'>
        <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
          <img src={PieChart} alt='Pie Chart' />
          {t('Statistics.title')}
        </div>
        <div className='flex flex-row mt-[50px] gap-24'>
          {loading ? (
            // Show skeleton placeholders while loading
            <>
              {renderSkeletonCard()}
              {renderSkeletonCard()}
            </>
          ) : (
            // Show actual data when loaded
            cropData.map((crop) => (
              <div key={crop.crop_id} className='w-1/2 z-[1]'>
                <Link
                  to={`/statistics/crops/${crop.crop_id}`}
                  className='py-2.5 mx-auto border-primary border bg-white rounded-4xl px-20 font-semibold text-[26px] text-primary w-fit'
                >
                  {crop.crop_name === "Bu'g'doy"
                    ? "G'alla hosili"
                    : 'Paxta hosili'}
                </Link>
                <div className='bg-white/40 pt-3 px-12 pb-16 rounded-[40px] mt-7'>
                  {/* <div className='font-medium text-xl mt-7 pb-7 border-b'>
                    {t('Statistics.totalSownArea')}: {getStatisticValue(crop, 'total_sown_area')} {t('Statistics.totalSownAreaUnit')}
                  </div> */}
                  <div className='font-medium text-xl mt-7 pb-7 border-b'>
                    {t('Statistics.landownersCount')}:{' '}
                    {getStatisticValue(crop, 'total_land_owners')}
                  </div>
                  {/* <div className='font-medium text-xl mt-7 pb-7 border-b'>
                    {t('Statistics.registeredLandsCount')}: {getStatisticValue(crop, 'total_registered_lands')}
                  </div> */}
                  <div className='font-medium text-xl mt-7 pb-7 border-b'>
                    Jami {crop.crop_id === 1 ? "g'alla" : 'paxta'} ekilishi
                    kerak bo'lgan yer maydoni: 5 600 ga
                  </div>
                  {/* <div className='font-medium text-xl mt-7 pb-7 border-b'>
                    {t('Statistics.wellCultivatedFields')}: {getStatisticValue(crop, 'percentage_well_grown_fields')}
                  </div>
                  <div className='font-medium text-xl mt-7 pb-7 border-b'>
                    {t('Statistics.mediumCultivatedFields')}: {getStatisticValue(crop, 'percentage_grown_fields')}
                  </div>
                  <div className='font-medium text-xl mt-7 pb-7 border-b'>
                    {t('Statistics.poorlyCultivatedFields')}: {getStatisticValue(crop, 'percentage_poorly_grown_fields')}
                  </div>
                  <div className='font-medium text-xl mt-7'>
                    {t('Statistics.unplantedFields')}: {getStatisticValue(crop, 'percentage_unplanted_fields')}
                  </div> */}
                  <div className='font-medium text-xl mt-7'>
                    {t('Statistics.contoursCount')}:{' '}
                    {getStatisticValue(crop, 'total_contours')}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <img
        src={BgLogo}
        alt='Logo in Background'
        className='fixed right-0 bottom-0 h-[85vh]'
      />
    </>
  )
}

export default Statistics
