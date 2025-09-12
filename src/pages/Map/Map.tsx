import { useTranslation } from 'react-i18next'
import MapIcon from '../../assets/icons/map-color.svg'
import Users from '../../assets/icons/users-color.svg'

const Map = () => {
  const { t } = useTranslation()
  return (
    <div className='pb-20 font-montserrat min-w-7xl'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={MapIcon} alt='Pie Chart' />
        {t('Map.title')}
      </div>
      <div className='flex flex-row items-start justify-between mt-11 gap-10'>
        <div className='flex-1'>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl'>
            <img src={Users} alt='Pie Chart' />
            {t('Map.miniMap')}
          </div>
          <div className='bg-white rounded-[20px] p-3 aspect-square mt-5'>/Maplibremap here/</div>
        </div>
        <div className='flex-1'>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl'>
            <img src={Users} alt='Pie Chart' />
            {t('Map.farmers')}
          </div>
          <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-col gap-5 items-center justify-center'>
            <img src={MapIcon} alt='Map Icon' className='w-16 h-16' />
            <h3 className='text-lg font-semibold tracking-wide text-center'>{t('Map.selectFieldInstruction')}</h3>
          </div>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl mt-7'>
            <img src={Users} alt='Pie Chart' />
            {t('Map.area')}
          </div>
          <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-col gap-5 items-center justify-center'>
            <img src={MapIcon} alt='Map Icon' className='w-16 h-16' />
            <h3 className='text-lg font-semibold tracking-wide text-center'>{t('Map.selectFieldInstruction')}</h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Map
