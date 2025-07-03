import MapIcon from '../../assets/icons/map-color.svg'
import Users from '../../assets/icons/users-color.svg'

const Map = () => {
  return (
    <div className='pb-20 font-montserrat min-w-7xl'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={MapIcon} alt='Pie Chart' />
        Карта
      </div>
      <div className='flex flex-row items-start justify-between mt-11 gap-10'>
        <div className='flex-1'>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl'>
            <img src={Users} alt='Pie Chart' />
            Мини-карта
          </div>
          <div className='bg-white rounded-[20px] p-3 aspect-square mt-5'></div>
        </div>
        <div className='flex-1'>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl'>
            <img src={Users} alt='Pie Chart' />
            Фермеры
          </div>
          <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-col gap-5 items-center justify-center'>
            <img src={MapIcon} alt='Map Icon' className='w-16 h-16' />
            <h3 className='text-lg font-semibold tracking-wide text-center'>Выберите на карте поле чтобы узнать <br /> информацию о нем</h3>
          </div>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl mt-7'>
            <img src={Users} alt='Pie Chart' />
            Площадь
          </div>
          <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-col gap-5 items-center justify-center'>
            <img src={MapIcon} alt='Map Icon' className='w-16 h-16' />
            <h3 className='text-lg font-semibold tracking-wide text-center'>Выберите на карте поле чтобы узнать <br /> информацию о нем</h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Map
