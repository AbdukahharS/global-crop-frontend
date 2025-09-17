import { useEffect, useState, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import PieChart from '../../assets/icons/pie-chart-color.svg'
import ChevronRight from '../../assets/icons/chevron-right.svg'
import Dropdown from '../../components/Dropdown'
import type { Region, District } from '../../types'
import api from '../../api/axios'
import { processRegions, processDistricts } from '../../utils/regions'
import { Map as OLMap, View } from 'ol'
import TileLayer from 'ol/layer/Tile'
import VectorLayer from 'ol/layer/Vector'
import OSM from 'ol/source/OSM'
import VectorSource from 'ol/source/Vector'
import GeoJSON from 'ol/format/GeoJSON'
import { Style, Fill, Stroke } from 'ol/style'
import { fromLonLat } from 'ol/proj'
import 'ol/ol.css'

const COLORS = ['#62D3FE', '#E4FF19', '#529DFF']

const Crops = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { id } = useParams()
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [regions, setRegions] = useState<Region[]>([])
  const [districts, setDistricts] = useState<District[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<OLMap | null>(null)

  const plantingQualityData = [
    { name: t('CropStatistics.wellPlanted'), value: 38.3, color: '#62D3FE' },
    { name: t('CropStatistics.poorlyPlanted'), value: 33.7, color: '#E4FF19' },
    { name: t('CropStatistics.mediumPlanted'), value: 28.0, color: '#529DFF' },
  ]

  const cropAreaData = [
    { name: t('Yield.wheat'), area: t('CropStatistics.areaUnit') },
    { name: t('Yield.corn'), area: t('CropStatistics.areaUnit') },
    { name: t('Yield.cotton'), area: t('CropStatistics.areaUnit') },
  ]

  const timeSeriesData = [
    { month: t('MonthsShort.january'), wheat: 6000000, corn: 3000000, cotton: 2000000 },
    { month: t('MonthsShort.february'), wheat: 7000000, corn: 3500000, cotton: 2500000 },
    { month: t('MonthsShort.march'), wheat: 6500000, corn: 4000000, cotton: 3000000 },
    { month: t('MonthsShort.april'), wheat: 8000000, corn: 4500000, cotton: 3500000 },
    { month: t('MonthsShort.may'), wheat: 8500000, corn: 5000000, cotton: 4000000 },
    { month: t('MonthsShort.june'), wheat: 9000000, corn: 5500000, cotton: 4500000 },
    { month: t('MonthsShort.july'), wheat: 8000000, corn: 6000000, cotton: 5000000 },
    { month: t('MonthsShort.august'), wheat: 7500000, corn: 5500000, cotton: 4500000 },
    { month: t('MonthsShort.september'), wheat: 7000000, corn: 5000000, cotton: 4000000 },
    { month: t('MonthsShort.october'), wheat: 6500000, corn: 4500000, cotton: 3500000 },
    { month: t('MonthsShort.november'), wheat: 6000000, corn: 4000000, cotton: 3000000 },
    { month: t('MonthsShort.december'), wheat: 5500000, corn: 3500000, cotton: 2500000 },
  ]

  const handleClick = () => {
    if (searchQuery.trim()) {
      navigate(
        `/statistics/crops/farmer?query=${encodeURIComponent(
          searchQuery.trim()
        )}`
      )
    } else {
      navigate('/statistics/crops/farmer')
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const regionsRes = await api('/regions')

        setRegions(processRegions(regionsRes.data.data))
      } catch (error: unknown) {
        console.error(error)
        const errorMessage =
          error instanceof Error ? error.message : 'Unknown error'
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
        const errorMessage =
          error instanceof Error ? error.message : 'Unknown error'
        toast.error(errorMessage)
      }
    }
    if (selectedRegion) {
      fetchDistricts(selectedRegion)
    }
  }, [selectedRegion])

  useEffect(() => {
    if (!id || !mapContainer.current || map.current) return

    const sampleGeoJson = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { name: 'Wheat Field 1' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [69.2380, 41.3760],
                [69.2420, 41.3750],
                [69.2480, 41.3765],
                [69.2510, 41.3785],
                [69.2520, 41.3820],
                [69.2500, 41.3850],
                [69.2460, 41.3860],
                [69.2420, 41.3845],
                [69.2390, 41.3825],
                [69.2370, 41.3790],
                [69.2380, 41.3760],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          properties: { name: 'Corn Field' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [69.2520, 41.3770],
                [69.2580, 41.3760],
                [69.2620, 41.3780],
                [69.2640, 41.3810],
                [69.2630, 41.3840],
                [69.2610, 41.3860],
                [69.2575, 41.3870],
                [69.2540, 41.3865],
                [69.2515, 41.3850],
                [69.2505, 41.3820],
                [69.2510, 41.3790],
                [69.2520, 41.3770],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          properties: { name: 'Cotton Field' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [69.2350, 41.3880],
                [69.2400, 41.3870],
                [69.2450, 41.3875],
                [69.2500, 41.3885],
                [69.2540, 41.3900],
                [69.2560, 41.3925],
                [69.2575, 41.3950],
                [69.2570, 41.3975],
                [69.2550, 41.3990],
                [69.2510, 41.3995],
                [69.2470, 41.3990],
                [69.2430, 41.3980],
                [69.2390, 41.3970],
                [69.2360, 41.3950],
                [69.2340, 41.3920],
                [69.2345, 41.3900],
                [69.2350, 41.3880],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          properties: { name: 'Wheat Field 2' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [69.2580, 41.3880],
                [69.2620, 41.3875],
                [69.2650, 41.3890],
                [69.2670, 41.3915],
                [69.2680, 41.3940],
                [69.2675, 41.3965],
                [69.2660, 41.3985],
                [69.2635, 41.3995],
                [69.2605, 41.3990],
                [69.2585, 41.3975],
                [69.2575, 41.3950],
                [69.2580, 41.3925],
                [69.2590, 41.3900],
                [69.2580, 41.3880],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          properties: { name: 'Corn Field 2' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [69.2320, 41.3720],
                [69.2370, 41.3715],
                [69.2410, 41.3725],
                [69.2435, 41.3740],
                [69.2450, 41.3760],
                [69.2445, 41.3780],
                [69.2430, 41.3795],
                [69.2405, 41.3805],
                [69.2375, 41.3800],
                [69.2345, 41.3790],
                [69.2325, 41.3770],
                [69.2315, 41.3745],
                [69.2320, 41.3720],
              ],
            ],
          },
        },
      ],
    }

    const osmLayer = new TileLayer({
      source: new OSM(),
    })

    const vectorSource = new VectorSource()

    const vectorLayer = new VectorLayer({
      source: vectorSource,
      style: (feature) => {
        const name = feature.get('name')
        let fillColor = 'rgba(46, 125, 50, 0.3)'
        let strokeColor = '#2E7D32'

        if (name?.includes('Wheat')) {
          fillColor = 'rgba(98, 211, 254, 0.3)'
          strokeColor = '#62D3FE'
        } else if (name?.includes('Corn')) {
          fillColor = 'rgba(228, 255, 25, 0.3)'
          strokeColor = '#E4FF19'
        } else if (name?.includes('Cotton')) {
          fillColor = 'rgba(82, 157, 255, 0.3)'
          strokeColor = '#529DFF'
        }

        return new Style({
          fill: new Fill({ color: fillColor }),
          stroke: new Stroke({ color: strokeColor, width: 2 }),
        })
      },
    })

    map.current = new OLMap({
      target: mapContainer.current,
      layers: [osmLayer, vectorLayer],
      controls: [],
      view: new View({
        center: fromLonLat([69.2500, 41.3850]),
        zoom: 14,
      }),
    })

    const geoJsonFormat = new GeoJSON()
    const features = geoJsonFormat.readFeatures(sampleGeoJson, {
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
  }, [id])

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
        <Dropdown
          data={regions}
          value='soato'
          title='name'
          setSelectedValue={setSelectedRegion}
          selectedValue={selectedRegion}
          placeholder={t('Statistics.regionListTitle')}
        />
        <Dropdown
          data={districts}
          title='name'
          value='soato'
          setSelectedValue={setSelectedDistrict}
          selectedValue={selectedDistrict}
          placeholder={t('Statistics.districtListTitle')}
          disabled={!selectedRegion}
        />
        <input
          type='text'
          className='py-[9px] border bg-white rounded-4xl px-7 font-medium border-primary text-primary min-w-sm'
          placeholder={t('Statistics.farmerInnPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          className='bg-accent py-2.5 text-white rounded-full px-10 font-semibold'
          onClick={handleClick}
        >
          {t('Statistics.searchButton')}
        </button>
      </div>
      <div className='bg-white rounded-[20px] p-8 mt-11'>
        {!id ? (
          <div className='text-center py-16'>
            <img
              src={PieChart}
              alt='Pie Chart'
              className='w-16 h-16 mx-auto mb-4 opacity-50'
            />
            <h3 className='text-xl font-semibold text-gray-600 mb-2'>
              {t('Statistics.noCropChosen')}
            </h3>
            <p className='text-gray-500'>
              {t('Statistics.noCropChosenDescription')}
            </p>
          </div>
        ) : (
          <div className='grid grid-cols-5 grid-rows-2 gap-6'>
            {/* Top Left: PieChart */}
            <div className='p-4 h-[300px]'>
              <ResponsiveContainer width='100%' height='100%'>
                <RechartsPieChart>
                  <Pie
                    data={plantingQualityData}
                    cx='50%'
                    cy='50%'
                    labelLine={false}
                    outerRadius={80}
                    fill='#8884d8'
                    dataKey='value'
                  >
                    {plantingQualityData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            {/* Top Middle: Shared Legend */}
            <div className='flex flex-row justify-between items-center gap-4 col-span-2 pr-6'>
              <div className='space-y-4'>
                {plantingQualityData.map((item, index) => (
                  <div key={item.name} className='flex items-center gap-3'>
                    <div
                      className='w-4 h-4 rounded-full'
                      style={{ backgroundColor: COLORS[index] }}
                    ></div>
                    <div>
                      <div className='font-medium text-sm'>{item.name}</div>
                      <div className='text-xs text-gray-500'>{item.value}%</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Crop area information */}
              <div className='mt-6 space-y-4'>
                {cropAreaData.map((crop, index) => (
                  <div key={crop.name} className='flex items-center gap-2'>
                    <div
                      className='w-3 h-3 rounded'
                      style={{ backgroundColor: COLORS[index] }}
                    ></div>
                    <div className='text-xs'>
                      <div className='font-medium'>{crop.name}</div>
                      <div className='text-gray-500'>{crop.area}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map spanning 2 columns and 2 rows */}
            <div
              className='row-span-2 col-span-2 p-2.5 rounded-[20px] border border-[#ECECEF]'
            >
              <div
                ref={mapContainer}
                className='w-full h-full rounded-lg'
                style={{ backgroundColor: 'transparent' }}
              />
            </div>

            {/* Bottom Left: LineChart spanning 2 columns */}
            <div className='col-span-3 rounded-[20px] border border-[#ECECEF] p-4 h-[300px]'>
              <ResponsiveContainer width='100%' height='100%'>
                <LineChart data={timeSeriesData}>
                  <CartesianGrid strokeDasharray='3 3' />
                  <XAxis dataKey='month' />
                  <YAxis
                    tickFormatter={(value) =>
                      `${(value / 1000000).toFixed(0)}M`
                    }
                  />
                  <Tooltip
                    formatter={(value: number) => [
                      `${(value / 1000000).toFixed(1)}M ${t('CropStatistics.areaUnit2')}`,
                      '',
                    ]}
                  />
                  <Line
                    type='monotone'
                    dataKey='wheat'
                    stroke='#529DFF'
                    strokeWidth={2}
                    dot={{ fill: '#529DFF', strokeWidth: 2 }}
                  />
                  <Line
                    type='monotone'
                    dataKey='corn'
                    stroke='#E4FF19'
                    strokeWidth={2}
                    dot={{ fill: '#E4FF19', strokeWidth: 2 }}
                  />
                  <Line
                    type='monotone'
                    dataKey='cotton'
                    stroke='#62D3FE'
                    strokeWidth={2}
                    dot={{ fill: '#62D3FE', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Crops
