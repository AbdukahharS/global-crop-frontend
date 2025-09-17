import { useEffect, useState, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  PieChart,
  Pie,
  //   Sector,
  Cell,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import Dropdown from '../../components/Dropdown'
import PieChartIcon from '../../assets/icons/pie-chart-color.svg'
import ChevronRight from '../../assets/icons/chevron-right.svg'
import ShieldStar from '../../assets/icons/shield-star-blue.svg'
import FarmerImg from '../../assets/farmer.png'
import Scanner from '../../assets/icons/scanner-color.svg'
import { Map as OLMap, View } from 'ol'
import TileLayer from 'ol/layer/Tile'
import VectorLayer from 'ol/layer/Vector'
import OSM from 'ol/source/OSM'
import VectorSource from 'ol/source/Vector'
import GeoJSON from 'ol/format/GeoJSON'
import { Style, Fill, Stroke } from 'ol/style'
import { fromLonLat } from 'ol/proj'
import 'ol/ol.css'
import type { Region, District } from '../../types'
import api, { getFarmerStatistics } from '../../api/axios'
import { toast } from 'sonner'
import { processRegions, processDistricts } from '../../utils/regions'

// Data will be moved inside component to use translations

const COLORS = ['#62D3FE', '#E4FF19', '#529DFF']

function formatNumberShort(value: number): string {
  const absValue = Math.abs(value)

  if (absValue >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`
  } else if (absValue >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  } else if (absValue >= 1_000) {
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}K`
  } else {
    return value.toString()
  }
}

interface FarmerStatistics {
  land: {
    id: number
    cad_number: string
    land_area: number
    land_user: {
      id: number
      name: string
      tax_number: string
      created_at: string
      updated_at: string
    }
    centroid: {
      lon: number
      lat: number
    }
    contours: unknown[]
    geometry: {
      type: string
      coordinates: unknown[]
    }
  }
}

const Farmer = () => {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [regions, setRegions] = useState<Region[]>([])
  const [districts, setDistricts] = useState<District[]>([])
  const [farmerData, setFarmerData] = useState<FarmerStatistics | null>(null)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [initialLoad, setInitialLoad] = useState(true)
  const [selectedYear, setSelectedYear] = useState<string | null>('2025')
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null)
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<OLMap | null>(null)

  const data = [
    { name: t('Yield.corn'), value: 33 },
    { name: t('Yield.wheat'), value: 38 },
    { name: t('Yield.cotton'), value: 28 },
  ]

  const dataArea = [
    { name: t('Months.january'), value: 532000 },
    { name: t('Months.february'), value: 2874000 },
    { name: t('Months.march'), value: 948300 },
    { name: t('Months.april'), value: 7312000 },
    { name: t('Months.may'), value: 1245000 },
    { name: t('Months.june'), value: 8640000 },
    { name: t('Months.july'), value: 675000 },
    { name: t('Months.august'), value: 4592000 },
    { name: t('Months.september'), value: 1098000 },
    { name: t('Months.october'), value: 3850000 },
    { name: t('Months.november'), value: 276300 },
    { name: t('Months.december'), value: 9172000 },
  ]

  const months = [
    { month: t('Months.january') },
    { month: t('Months.february') },
    { month: t('Months.march') },
    { month: t('Months.april') },
    { month: t('Months.may') },
    { month: t('Months.june') },
    { month: t('Months.july') },
    { month: t('Months.august') },
    { month: t('Months.september') },
    { month: t('Months.october') },
    { month: t('Months.november') },
    { month: t('Months.december') },
  ]

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setLoading(true)
    try {
      const data = await getFarmerStatistics(searchQuery.trim())
      setFarmerData(data.data)
    } catch (error: unknown) {
      console.error(error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch farmer data'
      toast.error(errorMessage)
      setFarmerData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const query = searchParams.get('query')
    if (query) {
      setSearchQuery(query)
      setLoading(true)
      getFarmerStatistics(query)
        .then(data => {
          setFarmerData(data.data)
          setInitialLoad(false)
        })
        .catch(error => {
          console.error(error)
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch farmer data'
          toast.error(errorMessage)
          setInitialLoad(false)
        })
        .finally(() => setLoading(false))
    } else {
      setInitialLoad(false)
    }
  }, [searchParams])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const regionsRes = await api('/regions')
        setRegions(processRegions(regionsRes.data.data))
      } catch (error: unknown) {
        console.error(error)
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        toast.error(errorMessage)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    const fetchDistricts = async (region_soato: string) => {
      try {
        const regionsRes = await api(`/regions/${region_soato}/districts`)

        setDistricts(processDistricts(regionsRes.data.data))
      } catch (error: unknown) {
        console.error(error)
        const errorMessage = error instanceof Error ? error.message : 'Unknown error'
        toast.error(errorMessage)
      }
    }
    if (selectedRegion) {
      fetchDistricts(selectedRegion)
    }
  }, [selectedRegion])

  useEffect(() => {
    if (!farmerData || !mapContainer.current || map.current) return

    const osmLayer = new TileLayer({
      source: new OSM(),
    })

    const vectorSource = new VectorSource()

    const vectorLayer = new VectorLayer({
      source: vectorSource,
      style: new Style({
        fill: new Fill({
          color: 'rgba(46, 125, 50, 0.3)',
        }),
        stroke: new Stroke({
          color: '#2E7D32',
          width: 2,
        }),
      }),
    })

    map.current = new OLMap({
      target: mapContainer.current,
      layers: [osmLayer, vectorLayer],
      controls: [],
      view: new View({
        center: fromLonLat([farmerData.land.centroid.lon, farmerData.land.centroid.lat]),
        zoom: 16,
      }),
    })

    const geoJsonFormat = new GeoJSON()
    const features = geoJsonFormat.readFeatures(farmerData.land.geometry, {
      dataProjection: 'EPSG:4326',
      featureProjection: 'EPSG:3857',
    })

    vectorSource.addFeatures(features)

    const extent = vectorSource.getExtent()
    map.current.getView().fit(extent, {
      padding: [20, 20, 20, 20],
      size: map.current.getSize(),
    })

    return () => {
      if (map.current) {
        map.current.dispose()
        map.current = null
      }
    }
  }, [farmerData])

  return (
    <div className='pb-20'>
      <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-2xl'>
        <img src={PieChartIcon} alt='Pie Chart' />
        {t('Statistics.title')}
      </div>
      <div className='flex flex-row items-center gap-4 text-xl font-semibold text-primary mt-9'>
        <Link className='opacity-50' to='/statistics'>
          {t('Breadcrumbs.statistics')}
        </Link>
        <img src={ChevronRight} />
        <Link className='opacity-50' to='/statistics/crops'>
          {t('Breadcrumbs.wheat')}
        </Link>
        <img src={ChevronRight} />
        <span>{t('Breadcrumbs.farmer')}</span>
      </div>
      <div className='flex flex-row gap-7 mt-11 items-start'>
        <div className='flex flex-col gap-3'>
          <Dropdown
            data={regions}
            title='name'
            value='soato'
            setSelectedValue={setSelectedRegion}
            selectedValue={selectedRegion}
            placeholder={t('Statistics.regionListTitle')}
          />
        </div>
        <div className='flex flex-col gap-3'>
          <Dropdown
            data={districts}
            title='name'
            value='soato'
            setSelectedValue={setSelectedDistrict}
            selectedValue={selectedDistrict}
            placeholder={t('Statistics.districtListTitle')}
            disabled={!selectedRegion}
          />
        </div>
        <input
          type='text'
          className='py-[9px] border bg-white rounded-4xl px-7 font-medium border-primary text-primary min-w-sm'
          placeholder={t('Statistics.farmerInnPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button
          className='bg-accent py-2.5 text-white rounded-full px-10 font-semibold disabled:opacity-50'
          onClick={handleSearch}
          disabled={loading || !searchQuery.trim()}
        >
          {loading ? 'Searching...' : t('Statistics.searchButton')}
        </button>
      </div>
      {loading || initialLoad ? (
        <div className='bg-white rounded-[20px] p-8 mt-11 flex flex-row gap-8 items-start justify-between'>
          <div className='max-w-xl'>
            <div className='flex flex-row items-center gap-5 mb-7'>
              <div className='w-[52px] h-[52px] rounded-full bg-gray-200 animate-pulse'></div>
              <div className='h-6 bg-gray-200 rounded animate-pulse w-48'></div>
              <div className='w-6 h-6 bg-gray-200 rounded animate-pulse'></div>
            </div>
            <div className='flex flex-row text-lg font-medium gap-11 mb-4'>
              <div className='h-5 bg-gray-200 rounded animate-pulse w-32'></div>
              <div className='h-5 bg-gray-200 rounded animate-pulse w-40'></div>
            </div>
            <div className='space-y-2 mb-7'>
              <div className='h-4 bg-gray-200 rounded animate-pulse w-56'></div>
              <div className='h-4 bg-gray-200 rounded animate-pulse w-48'></div>
            </div>
            <div className='space-y-3 mb-7'>
              <div className='h-5 bg-gray-200 rounded animate-pulse w-full'></div>
              <div className='h-5 bg-gray-200 rounded animate-pulse w-full'></div>
              <div className='h-5 bg-gray-200 rounded animate-pulse w-3/4'></div>
            </div>
            <div className='h-10 bg-gray-200 rounded-full animate-pulse w-32'></div>
          </div>
          <div className='border border-primary rounded-xl w-[462px] h-[300px] p-2.5'>
            <div className='w-full h-full bg-gray-200 rounded animate-pulse'></div>
          </div>
          <div className='border border-primary rounded-xl w-[462px] h-[300px] p-2.5'>
            <div className='w-full h-full bg-gray-200 rounded animate-pulse'></div>
          </div>
        </div>
      ) : farmerData ? (
        <div className='bg-white rounded-[20px] p-8 mt-11 flex flex-row gap-8 items-start justify-between'>
          <div className='max-w-xl'>
            <div className='flex flex-row items-center gap-5 mb-7'>
              <img
                src={FarmerImg}
                alt='Farmer Profile Picture'
                className='w-[52px] h-[52px] rounded-full'
              />
              <span className='font-semibold text-xl'>{farmerData.land.land_user.name}</span>
              <img src={ShieldStar} alt='Shield Star Icon' />
            </div>
            <div className='flex flex-row text-lg font-medium gap-11'>
              <span>{farmerData.land.land_area} {t('Statistics.landArea')}</span>
              <span>Tax: {farmerData.land.land_user.tax_number}</span>
            </div>
            <div className='mt-4 text-sm text-gray-600'>
              <p>Cadastral Number: {farmerData.land.cad_number}</p>
              <p>Coordinates: {farmerData.land.centroid.lat.toFixed(6)}, {farmerData.land.centroid.lon.toFixed(6)}</p>
            </div>
            <p className='text-xl mt-7'>
              Sorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
            <button className='bg-accent font-semibold py-2 px-10 text-white rounded-full mt-7'>
              {t('Statistics.learnMore')}
            </button>
          </div>
        <div className='border border-primary rounded-xl w-[462px] h-[300px] p-2.5'>
          <ResponsiveContainer width='100%' height='100%'>
            <PieChart width={400} height={400}>
              <Pie
                data={data}
                cx='50%'
                cy='50%'
                labelLine={false}
                outerRadius={80}
                fill='#8884d8'
                dataKey='value'
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend
                align='right'
                layout='vertical'
                verticalAlign='middle'
                iconType='circle'
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className='border border-primary rounded-xl w-[462px] h-[300px] p-2.5'>
          <div
            ref={mapContainer}
            className='w-full h-full rounded-lg'
            style={{ backgroundColor: 'transparent' }}
          />
        </div>
        </div>
      ) : null}

      {!farmerData && !loading && !initialLoad && searchParams.get('query') && (
        <div className='bg-white rounded-[20px] p-8 mt-11 text-center'>
          <p className='text-lg text-gray-600'>No farmer data found for the given search query.</p>
        </div>
      )}

      {!farmerData && !searchParams.get('query') && !loading && !initialLoad && (
        <div className='bg-white rounded-[20px] p-8 mt-11 text-center'>
          <p className='text-lg text-gray-600'>Enter a cadastral number or tax number to search for farmer statistics.</p>
        </div>
      )}
      <div className='flex flex-row gap-7 mt-11 items-start'>
        <div className='flex flex-col gap-3'>
          <Dropdown
            data={[{ year: '2023' }, { year: '2024' }, { year: '2025' }]}
            title='year'
            value='year'
            setSelectedValue={setSelectedYear}
            selectedValue={selectedYear}
            placeholder='2025'
          />
        </div>
        <div className='flex flex-col gap-3'>
          <Dropdown
            data={months}
            title='month'
            value='month'
            setSelectedValue={setSelectedMonth}
            selectedValue={selectedMonth}
            placeholder={t('Months.march')}
          />
        </div>
      </div>

      {loading || initialLoad ? (
        <>
          {[1, 2, 3].map((index) => (
            <div key={index}>
              <div className='mt-10 flex flex-row items-center gap-2.5'>
                <div className='w-6 h-6 bg-gray-200 rounded animate-pulse'></div>
                <div className='h-6 bg-gray-200 rounded animate-pulse w-24'></div>
              </div>
              <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
                <div className='w-full h-full bg-gray-200 rounded animate-pulse'></div>
              </div>
            </div>
          ))}
        </>
      ) : farmerData ? (
        <>
          <div className='mt-10 flex flex-row items-center gap-2.5 text-primary text-xl font-semibold'>
            <img src={Scanner} alt='Scanner icon' />
            {t('Yield.wheat')}
          </div>
          <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
            <ResponsiveContainer width='100%' height='100%'>
              <AreaChart
                width={500}
                height={400}
                data={dataArea}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray='3 3' />
                <XAxis dataKey='name' />
                <YAxis type='number' tickFormatter={formatNumberShort} />
                <Tooltip />
                <Area
                  type='monotone'
                  dataKey='value'
                  stroke='#2382FF'
                  fill='#2382FF60'
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className='mt-10 flex flex-row items-center gap-2.5 text-primary text-xl font-semibold'>
            <img src={Scanner} alt='Scanner icon' />
            {t('Yield.corn')}
          </div>
          <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
            <ResponsiveContainer width='100%' height='100%'>
              <AreaChart
                width={500}
                height={400}
                data={dataArea}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray='3 3' />
                <XAxis dataKey='name' />
                <YAxis type='number' tickFormatter={formatNumberShort} />
                <Tooltip />
                <Area
                  type='monotone'
                  dataKey='value'
                  stroke='#F2FF03'
                  fill='#F2FF0360'
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className='mt-10 flex flex-row items-center gap-2.5 text-primary text-xl font-semibold'>
            <img src={Scanner} alt='Scanner icon' />
            {t('Yield.cotton')}
          </div>
          <div className='bg-white rounded-[20px] p-8 mt-5 h-[374px]'>
            <ResponsiveContainer width='100%' height='100%'>
              <AreaChart
                width={500}
                height={400}
                data={dataArea}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid strokeDasharray='3 3' />
                <XAxis dataKey='name' />
                <YAxis type='number' tickFormatter={formatNumberShort} />
                <Tooltip />
                <Area
                  type='monotone'
                  dataKey='value'
                  stroke='#62CCFE'
                  fill='#62CCFE60'
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : null}
    </div>
  )
}

export default Farmer
