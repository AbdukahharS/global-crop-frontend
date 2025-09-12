import { useTranslation } from 'react-i18next'
import MapIcon from '../../assets/icons/map-color.svg'
import Users from '../../assets/icons/users-color.svg'
import Farmer from '../../assets/farmer.png'
import ShieldStar from '../../assets/icons/shield-star-blue.svg'
import Lattice from '../../assets/lattice.png'
import Land from '../../assets/land.png'

const FarmerMap = () => {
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
          <div className='bg-white rounded-[20px] p-3 aspect-square mt-5'></div>
        </div>
        <div className='flex-1'>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl'>
            <img src={Users} alt='Pie Chart' />
            {t('Map.farmers')}
          </div>
          <div className='bg-white rounded-[20px] p-6 mt-5'>
            <div className='flex flex-row gap-3 items-center'>
              <img src={Farmer} className='w-20 h-20' />
              <h4 className='text-2xl font-semibold'>
                Гаибназаров Акбар Ашрафович
              </h4>
              <img src={ShieldStar} alt='' />
            </div>
            <p className='mt-3 text-xl font-medium ml-24'>
              Yorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent.
            </p>
          </div>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl mt-7'>
            <img src={Users} alt='Pie Chart' />
            {t('Map.area')}
          </div>
          <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-row gap-5 items-end justify-between relative'>
            <div className='flex flex-col justify-between'>
              <div className='font-semibold text-[22px]'>
                <p>5 000 000 х 6 000 000 м<sup>2</sup></p>
                <p>1 100 {t('Map.hectares')}</p>
              </div>
              <div className='text-[22px] font-medium flex flex-col gap-3 mt-12'>
                <p className='font-semibold text-primary/60'>{t('Map.yield')}</p>
                <p>{t('Map.perMonth')}: 000000</p>
                <p>{t('Map.per3Months')}: 000000</p>
                <p>{t('Map.perYear')}: 000000</p>
              </div>
            </div>
            <img src={Land} alt='' />
            <img src={Lattice} className='absolute bottom-0 right-0' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default FarmerMap
