import { Link } from 'react-router-dom'
import PieChart from '../../assets/icons/pie-chart-color.svg'
import ChevronRight from '../../assets/icons/chevron-right.svg'
import ChevronDown from '../../assets/icons/chevron-down.svg'

const Crops = () => {
  return (
    <div className='pr-16 pb-20'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={PieChart} alt='Pie Chart' />
        Статистика
      </div>
      <div className='flex flex-row items-center gap-4 text-xl font-semibold text-primary mt-9'>
        <Link className='opacity-50' to='/statistics'>Статистика</Link>
        erdsgyssertfrr
        <img src={ChevronRight} />
        <span>Пшеница</span>
      </div>
      <div className='flex flex-row gap-7 items-center mt-11'>
        <button className='py-[9px] border-primary border bg-white rounded-4xl flex flex-row px-9 gap-3 font-medium text-primary'>
          Список регионов
          <img src={ChevronDown} />
        </button>
      </div>
    </div>
  )
}

export default Crops
