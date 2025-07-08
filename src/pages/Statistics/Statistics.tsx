import { Link } from 'react-router-dom'
import PieChart from '../../assets/icons/pie-chart-color.svg'
import BgLogo from '../../assets/bg-logo.svg'
import { useTranslation } from 'react-i18next'

const Statistics = () => {
  const { t } = useTranslation()
  const agricultureData = [
    t('Statistics.totalSownArea'),
    t('Statistics.landownersCount'),
    t('Statistics.registeredLandsCount'),
    t('Statistics.contoursCount'),
    t('Statistics.wellCultivatedFields'),
    t('Statistics.mediumCultivatedFields'),
    t('Statistics.poorlyCultivatedFields'),
    t('Statistics.unplantedFields'),
  ]
  return (
    <>
      <div className='pr-16 pb-20 z-10'>
        <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
          <img src={PieChart} alt='Pie Chart' />
          {t('Statistics.title')}
        </div>
        <div className='flex flex-row mt-[50px] gap-24'>
          <div className='w-1/2'>
            <Link
              to='/statistics/crops'
              className='py-2.5 mx-auto border-primary border bg-white rounded-4xl px-20 font-semibold text-[26px] text-primary w-fit'
            >
              {t('Statistics.wheat')}
            </Link>
            <div className='bg-white/40 pt-3 px-12 pb-16 rounded-[40px] mt-7'>
              {agricultureData.map((item, ind) => (
                <div
                  key={ind}
                  className={`font-medium text-xl mt-7 ${
                    ind !== agricultureData.length - 1 && 'pb-7 border-b'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className='w-1/2'>
            <Link
              to='/statistics/crops'
              className='py-2.5 mx-auto border-primary border bg-white rounded-4xl px-20 font-semibold text-[26px] text-primary w-fit'
            >
              {t('Statistics.cotton')}
            </Link>
            <div className='bg-white/40 pt-3 px-12 pb-16 rounded-[40px] mt-7'>
              {agricultureData.map((item, ind) => (
                <div
                  key={ind}
                  className={`font-medium text-xl mt-7 ${
                    ind !== agricultureData.length - 1 && 'pb-7 border-b'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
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
