import React from 'react'
import Barchart from '../../assets/icons/bar-chart-color.svg'
import { Link } from 'react-router-dom'

const getTodayDate = (): string => {
  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mm = String(today.getMonth() + 1).padStart(2, '0') // Months are 0-based
  const yyyy = today.getFullYear()

  return `${dd}.${mm}.${yyyy}`
}

const Analysis = () => {
  const tableData = [
    {
      id: 1,
      region: 'Қорақалпоғистон',
      values: Array(14).fill(''),
    },
    {
      id: 2,
      region: 'Андижон',
      values: Array(14).fill(''),
    },
    {
      id: 3,
      region: 'Бухоро',
      values: Array(14).fill(''),
    },
    {
      id: 4,
      region: 'Жиззах',
      values: Array(14).fill(''),
    },
    {
      id: 5,
      region: 'Қашқадарё',
      values: Array(14).fill(''),
    },
    {
      id: 6,
      region: 'Навоий',
      values: Array(14).fill(''),
    },
    {
      id: 7,
      region: 'Наманган',
      values: Array(14).fill(''),
    },
    {
      id: 8,
      region: 'Самарқанд',
      values: Array(14).fill(''),
    },
    {
      id: 9,
      region: 'Сурхондарё',
      values: Array(14).fill(''),
    },
    {
      id: 10,
      region: 'Сирдарё',
      values: Array(14).fill(''),
    },
    {
      id: 11,
      region: 'Тошкент',
      values: Array(14).fill(''),
    },
    {
      id: 12,
      region: 'Фарғона',
      values: Array(14).fill(''),
    },
    {
      id: 13,
      region: 'Хоразм',
      values: Array(14).fill(''),
    },
    {
      id: 14,
      region: 'Тошкент шаҳар',
      values: Array(14).fill(''),
    },
  ]

  return (
    <div className='pb-20 font-montserrat min-w-7xl'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={Barchart} alt='Pie Chart' />
        Свод-анализ
      </div>
      <div className='bg-white rounded-[40px] p-6 mt-11'>
        <div className='border border-primary rounded-[30px] py-9 px-8'>
          <p className='font-montserrat font-semibold text-primary text-2xl tracking-wide'>
            "Агробанк" АТБ филиаллари томонидан хизмат кўрсатилаётган ғалла
            хомашёси етиштирувчи қишлоқ хўжалиги корхоналарининг 2025 йил ҳосили
            учун экилган ғалла ҳолати бўйича ўтказилган мониторинг натижалари
            тўғрисида
          </p>
          <h3 className='text-center mt-7 font-montserrat font-semibold text-2xl'>
            Информация
          </h3>
          <div className='flex flex-row items-center justify-between px-14 font-semibold mt-2.5'>
            <span>{getTodayDate()}</span>
            <span>млн.сум </span>
          </div>
          <div className='grid-container overflow-hidden'>
            {/* Header Row 1 */}
            <div
              className='grid-cell border border-primary rounded-tl-[12px] rounded-bl-[12px] m-1 mr-0'
              style={{ gridRow: '1 / 6', gridColumn: '1 / 2' }}
            >
              №
            </div>
            <div
              className='grid-cell border border-primary rounded-tr-[12px] rounded-br-[12px] border-l-0 m-1 ml-0'
              style={{ gridRow: '1 / 6', gridColumn: '2 / 3' }}
            >
              Вилоят номи
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '1 / 5', gridColumn: '3 / 6' }}
            >
              2025 йил галла хосилини етиштириш учун имзоланган кредит
              шартномалар
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '1 / 2', gridColumn: '6 / 17' }}
            >
              Шундан
            </div>

            {/* Header Row 2 */}
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '2 / 5', gridColumn: '6 / 8' }}
            >
              Хакикатда экилган майдон
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '2 / 3', gridColumn: '8 / 15' }}
            >
              Шундан
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '2 / 5', gridColumn: '15 / 17' }}
            >
              Экилмаган майдон
            </div>

            {/* Header Row 3 */}
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '3 / 5', gridColumn: '8 / 10' }}
            >
              Униб чикган майдон
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '3 / 4', gridColumn: '10 / 13' }}
            >
              Шундан
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '3 / 5', gridColumn: '13 / 15' }}
            >
              Униб чикмаган майдон
            </div>

            {/* Header Row 4 */}
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '4 / 5', gridColumn: '10 / 13' }}
            >
              Ривожланиш фазаси
            </div>

            {/* Header Row 5 (Most Granular Columns) */}
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '3 / 4' }}
            >
              ф/х сони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '4 / 5' }}
            >
              экин майдон (га)
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '5 / 6' }}
            >
              ялпи хосил микдори (тонна)
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '6 / 7' }}
            >
              ф/х сони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '7 / 8' }}
            >
              экин майдон
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '8 / 9' }}
            >
              ф/х сони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '9 / 10' }}
            >
              экин майдон
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '10 / 11' }}
            >
              Яхши галла майдони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '11 / 12' }}
            >
              Уртача галла майдони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '12 / 13' }}
            >
              Коникарсиз галла майдони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '13 / 14' }}
            >
              ф/х сони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '14 / 15' }}
            >
              экин майдон
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '15 / 16' }}
            >
              ф/х сони
            </div>
            <div
              className='grid-cell seperate-cell'
              style={{ gridRow: '5 / 6', gridColumn: '16 / 17' }}
            >
              экин майдон
            </div>

            {/* Table Body - Total Row */}
            <div
              className='grid-cell font-bold seperate-cell'
              style={{ gridColumn: '1 / 3' }}
            >
              Всего
            </div>
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={`total-${i}`}
                className={`grid-cell collapse-cell ${
                  i === 0 && 'rounded-tl-[12px]'
                } ${i === 13 && 'border-r border-primary rounded-tr-[12px]'}`}
              ></div>
            ))}

            {/* Table Body - Data Rows */}
            {tableData.map((row, rowIndex) => (
              <React.Fragment key={row.id}>
                <div className='grid-cell border border-primary rounded-tl-[12px] rounded-bl-[12px] m-1 mr-0'>
                  {row.id}
                </div>
                <Link
                  to='/analysis/region'
                  className='grid-cell border border-primary rounded-tr-[12px] rounded-br-[12px] border-l-0 m-1 ml-0'
                  style={{ textAlign: 'left' }}
                >
                  {row.region}
                </Link>
                {row.values.map((value, cellIndex) => (
                  <div
                    key={`${row.id}-${cellIndex}`}
                    className={`grid-cell collapse-cell ${
                      cellIndex === row.values.length - 1 &&
                      'border-r border-primary'
                    } ${
                      rowIndex === tableData.length - 1 &&
                      'border-b border-primary'
                    } ${
                      rowIndex === tableData.length - 1 &&
                      cellIndex === 0 &&
                      'rounded-bl-[12px]'
                    } ${
                      rowIndex === tableData.length - 1 &&
                      cellIndex === row.values.length - 1
                        ? 'rounded-br-[12px]'
                        : ''
                    }`}
                  >
                    {value}
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analysis
