import { useState } from 'react'
import Widget from '../assets/icons/widget-color.svg'
import Trash from '../assets/icons/trash.svg'
import Dots from '../assets/icons/three-dot.svg'

const Panel = () => {
  const [selected, setSelected] = useState<number[]>([])
  const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null)

  const data = Array(5).fill({
    name: 'Akbar Cholponovich',
    username: 'Akbar_24',
    number: '+998 77 777 77 77',
    email: 'akbarcholpon52@gmail.com',
    location: 'Tashkent - Mirabad',
  })

  const handleChange = (numb: any) => {
    const ind = selected.indexOf(numb)

    if (ind === -1) {
      setSelected([...selected, numb])
    } else {
      const newData = selected.filter((_, i) => i !== ind)

      setSelected(newData)
    }
  }

  const toggleMenu = (index: number) => {
    setOpenMenuIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className='pb-20 z-10'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={Widget} alt='Pie Chart' />
        Панель управления
      </div>
      <div className='flex flex-row justify-between items-center mt-11'>
        <div
          className={`flex flex-row items-center gap-7 transition-opacity duration-300 ${
            selected.length > 0 ? 'opacity-100' : 'opacity-0 -z-10'
          }`}
        >
          <button className='bg-white border border-primary py-3 px-14 rounded-full text-primary font-semibold'>
            Деактивировать
          </button>
          <button className=' bg-red-500/10 py-3 px-14 rounded-full text-red-500 font-semibold flex flex-row items-center gap-2'>
            <img src={Trash} />
            Удалить
          </button>
        </div>
        <button className='bg-primary py-3 px-14 rounded-full text-white font-semibold'>
          + Добавить пользователя
        </button>
      </div>
      <div className='flex flex-col gap-7 mt-10'>
        {data.map((item, ind) => (
          <div
            key={ind}
            className='border border-primary py-5 px-8 rounded-full flex flex-row justify-between items-center'
          >
            <span className='relative w-5 h-5'>
              <input
                type='checkbox'
                name='region'
                checked={selected.includes(ind)}
                onChange={() => handleChange(ind)}
                className='appearance-none w-full h-full rounded-full border-2 border-primary checked:border-primary checked:bg-white cursor-pointer'
              />
              <span
                className={`
                      pointer-events-none absolute top-1/2 left-1/2 w-2.5 h-2.5
                      rounded-full bg-primary transform -translate-x-1/2 -translate-y-1/2
                      transition-opacity duration-200 ease-in-out
                      ${selected.includes(ind) ? 'opacity-100' : 'opacity-0'}
                    `}
              />
            </span>
            <span>{item.name}</span>
            <span>{item.username}</span>
            <span>{item.number}</span>
            <span>{item.email}</span>
            <span>{item.location}</span>
            <div className='relative'>
              <button onClick={() => toggleMenu(ind)} className='w-5'>
                <img src={Dots} className='h-[21.5px] mx-auto' />
              </button>

              {openMenuIndex === ind && (
                <div className='absolute right-0 top-8 bg-white shadow-lg border border-gray-200 rounded-lg z-50 min-w-[150px]'>
                  <button className='w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-primary text-primary font-medium'>
                    Редактировать
                  </button>
                  <button className='w-full text-left px-4 py-2 hover:bg-gray-100 border-b border-primary text-primary font-medium'>
                    Деактивировать
                  </button>
                  <button className='w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500 font-medium'>
                    Удалить
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Panel
