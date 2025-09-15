import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'
import api from '../../api/axios'
import { Map as OLMap, View } from 'ol'
import TileLayer from 'ol/layer/Tile'
import VectorTileLayer from 'ol/layer/VectorTile'
import VectorLayer from 'ol/layer/Vector'
import OSM from 'ol/source/OSM'
import VectorTileSource from 'ol/source/VectorTile'
import VectorSource from 'ol/source/Vector'
import MVT from 'ol/format/MVT'
import { Style, Fill, Stroke, Icon } from 'ol/style'
import Point from 'ol/geom/Point'
import Feature from 'ol/Feature'
import { fromLonLat } from 'ol/proj'
import 'ol/ol.css'
import MapIcon from '../../assets/icons/map-color.svg'
import MapPoint from '../../assets/icons/map-point.svg'
import Users from '../../assets/icons/users-color.svg'
import Farmer from '../../assets/farmer.png'
import ShieldStar from '../../assets/icons/shield-star-blue.svg'
import Lattice from '../../assets/lattice.png'
import Plus from '../../assets/icons/plus.svg'
import Minus from '../../assets/icons/minus.svg'

interface LandData {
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
    contours: Array<{
      id: number
      land: number
      crop: number
      land_area: number
      harvest: null | any
      geometry: {
        type: string
        coordinates: number[][][][]
      }
      created_at: string
      updated_at: string
    }>
  }
  yield: {
    monthly: number
    month_3: number
    yearly: number
  }
}

const Map = () => {
  const { t } = useTranslation()
  const mapContainer = useRef<HTMLDivElement>(null)
  const contourContainer = useRef<HTMLDivElement>(null)
  const map = useRef<OLMap | null>(null)
  const contourMap = useRef<OLMap | null>(null)
  const [selectedLand, setSelectedLand] = useState<LandData | null>(null)
  const [selectedFeature, setSelectedFeature] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const vectorTileLayerRef = useRef<VectorTileLayer | null>(null)
  const highlightLayerRef = useRef<VectorLayer<any> | null>(null)

  useEffect(() => {
    if (map.current || !mapContainer.current) return

    // Create OpenStreetMap base layer
    const osmLayer = new TileLayer({
      source: new OSM(),
    })

    // Create vector tile layer
    const vectorTileLayer = new VectorTileLayer({
      source: new VectorTileSource({
        format: new MVT(),
        url: 'https://global-crop.a-bro.uz/api/v1/tiles/agro/land/{z}/{x}/{y}.pbf',
      }),
      style: function () {
        // Default style - selection styling will be handled by highlight layer
        return new Style({
          fill: new Fill({
            color: '#cdecb266', // Semi-transparent green fill
          }),
          stroke: new Stroke({
            color: '#2E7D3266',
            width: 1,
          }),
        })
      },
    })

    // Store reference to vector tile layer
    vectorTileLayerRef.current = vectorTileLayer

    // Initialize OpenLayers map
    map.current = new OLMap({
      target: mapContainer.current,
      layers: [osmLayer, vectorTileLayer],
      controls: [], // Remove all default controls including zoom
      view: new View({
        center: fromLonLat([72.47, 40.60]), // Convert to Web Mercator
        zoom: 12,
      }),
    })

    console.log('🗺️ OpenLayers map initialized with vector tiles')

    // Add pointer cursor on hover
    map.current.on('pointermove', function (evt) {
      const features = map.current!.getFeaturesAtPixel(evt.pixel)
      if (features.length > 0) {
        map.current!.getTargetElement().style.cursor = 'pointer'
      } else {
        map.current!.getTargetElement().style.cursor = ''
      }
    })

    // Helper function to create point from API centroid coordinates
    const createCentroidPoint = (centroid: { lon: number; lat: number }): Point => {
      // Convert from WGS84 (lon, lat) to Web Mercator projection
      const projectedCoords = fromLonLat([centroid.lon, centroid.lat])
      console.log('🎯 Using API-provided centroid coordinates:', centroid)
      return new Point(projectedCoords)
    }

    // Add click handler to fetch land details
    map.current.on('singleclick', async function (evt) {
      const features = map.current!.getFeaturesAtPixel(evt.pixel)
      if (features.length > 0) {
        const feature = features[0]
        const properties = feature.getProperties()
        const landId = properties.id

        if (landId) {
          console.log('🖱️ Fetching land data for ID:', landId)
          setLoading(true)

          // Remove previous highlight layer using ref
          if (highlightLayerRef.current && map.current) {
            map.current.removeLayer(highlightLayerRef.current)
            console.log('🗑️ Removed previous highlight layer')
          }

          // Create highlight layer for polygon (we'll add the point marker after API response)
          const featureClone = feature.clone()

          // Create initial highlight layer with just the polygon
          // We'll add the point marker after getting the API response
          const highlightSource = new VectorSource({
            features: [featureClone],
          })

          // Create highlight layer for both polygon selection and map pointer
          const newHighlightLayer = new VectorLayer({
            source: highlightSource,
            style: (feature) => {
              const geometry = feature.getGeometry()

              // Style for the point (map pointer)
              if (geometry instanceof Point) {
                return new Style({
                  image: new Icon({
                    src: MapPoint,
                    scale: 0.8,
                    anchor: [0.5, 1], // Anchor at bottom center of icon
                  }),
                })
              }

              // Style for the polygon (thicker stroke for selection)
              return new Style({
                fill: new Fill({
                  color: '#cdecb2', // Transparent fill so base layer shows through
                }),
                stroke: new Stroke({
                  color: '#2E7D3266',
                  width: 3, // Thicker stroke for selected feature
                }),
              })
            },
          })

          // Add highlight layer to map
          if (map.current) {
            map.current.addLayer(newHighlightLayer)
            highlightLayerRef.current = newHighlightLayer
            console.log('✅ Added new highlight layer')
          }

          // Store the clicked feature for geometry rendering
          setSelectedFeature(feature)

          try {
            const response = await api.get(`https://global-crop.a-bro.uz/api/v1/land/${landId}/`)
            if (response.data.success) {
              const landData = response.data.data
              setSelectedLand(landData)
              console.log('✅ Land data loaded:', landData)

              // Now add the centroid point marker using API-provided coordinates
              if (landData.land.centroid && highlightLayerRef.current) {
                const centroidPoint = createCentroidPoint(landData.land.centroid)
                const pointFeature = new Feature({
                  geometry: centroidPoint,
                })

                // Add the point feature to the existing highlight layer
                const source = highlightLayerRef.current.getSource()
                if (source) {
                  source.addFeature(pointFeature)
                  console.log('✅ Added API centroid point to map')
                }
              }
            }
          } catch (error) {
            console.error('❌ Failed to fetch land data:', error)
          } finally {
            setLoading(false)
          }
        }
      }
    })

    return () => {
      if (map.current) {
        map.current.dispose()
        map.current = null
      }
    }
  }, [])

  // Create geometry visualization using vector tile feature
  useEffect(() => {
    if (!selectedFeature) return

    const createGeometryMap = () => {
      if (!contourContainer.current) {
        // Retry after a short delay if container isn't ready
        setTimeout(createGeometryMap, 50)
        return
      }

      // Dispose existing contour map
      if (contourMap.current) {
        contourMap.current.dispose()
        contourMap.current = null
      }

      try {
        console.log('🗺️ Creating geometry map from vector tile feature')

        // Clone the feature to avoid modifying the original
        const featureClone = selectedFeature.clone()

        // Create vector source with the feature
        const vectorSource = new VectorSource({
          features: [featureClone],
        })

        // Create vector layer
        const vectorLayer = new VectorLayer({
          source: vectorSource,
          style: new Style({
            fill: new Fill({
              color: '#2E7D3266',
            }),
            stroke: new Stroke({
              color: '#2E7D32',
              width: 1,
            }),
          }),
        })

        // Get the feature geometry and calculate extent
        const geometry = featureClone.getGeometry()
        if (!geometry) {
          console.log('⚠️ No geometry in feature')
          return
        }

        const extent = geometry.getExtent()
        console.log('🗺️ Feature extent:', extent)

        // Check if extent is valid
        const isValidExtent = extent &&
          isFinite(extent[0]) && isFinite(extent[1]) &&
          isFinite(extent[2]) && isFinite(extent[3]) &&
          extent[0] !== extent[2] && extent[1] !== extent[3]

        if (!isValidExtent) {
          console.log('⚠️ Invalid extent, using fallback')
          return
        }

        // Create contour map without controls and with transparent background
        contourMap.current = new OLMap({
          target: contourContainer.current,
          layers: [vectorLayer],
          controls: [], // Remove all controls (zoom, attribution, etc.)
          view: new View({
            projection: 'EPSG:3857',
          }),
        })

        // Make the map container and all elements transparent
        const mapContainer = contourContainer.current
        const mapElement = mapContainer.querySelector('.ol-viewport')
        const canvasElement = mapContainer.querySelector('canvas')

        // Set transparent backgrounds on all map elements
        mapContainer.style.backgroundColor = 'transparent'
        if (mapElement) {
          (mapElement as HTMLElement).style.backgroundColor = 'transparent'
        }
        if (canvasElement) {
          (canvasElement as HTMLElement).style.backgroundColor = 'transparent'
        }

        // Also set transparent on the OpenLayers map target
        if (contourMap.current) {
          const target = contourMap.current.getTargetElement()
          if (target) {
            target.style.backgroundColor = 'transparent'
          }
        }

        // Fit to feature geometry with timeout to ensure map is rendered
        setTimeout(() => {
          if (contourMap.current) {
            contourMap.current.getView().fit(extent, {
              padding: [20, 20, 20, 20],
              size: contourMap.current.getSize(),
            })

            // Apply transparent styling after map is fully rendered
            const mapContainer = contourContainer.current
            if (mapContainer) {
              const viewport = mapContainer.querySelector('.ol-viewport')
              const canvas = mapContainer.querySelector('canvas')
              const layers = mapContainer.querySelectorAll('.ol-layer')

              // Force transparent on all elements
              mapContainer.style.backgroundColor = 'transparent'
              if (viewport) (viewport as HTMLElement).style.backgroundColor = 'transparent'
              if (canvas) (canvas as HTMLElement).style.backgroundColor = 'transparent'

              layers.forEach(layer => {
                (layer as HTMLElement).style.backgroundColor = 'transparent'
              })
            }
          }
        }, 100)

        console.log('✅ Geometry map created from vector tile feature')

      } catch (error) {
        console.error('❌ Failed to create geometry map:', error)
      }
    }

    // Start the creation process
    createGeometryMap()

    return () => {
      if (contourMap.current) {
        contourMap.current.dispose()
        contourMap.current = null
      }
    }
  }, [selectedFeature])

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
          <div className='bg-white rounded-[20px] p-3 aspect-square mt-5 relative'>
            <div
              ref={mapContainer}
              className='w-full h-full rounded-[16px]'
              style={{ minHeight: '400px' }}
            />

            {/* Custom Zoom Controls */}
            <div className='absolute top-1/2 -translate-y-1/2 right-5 flex flex-col gap-10 items-center py-3.5 bg-white border border-[#2E7D32] w-[38px] rounded-[19px]'>
              <button
                onClick={() => {
                  if (map.current) {
                    const view = map.current.getView()
                    const zoom = view.getZoom()
                    if (zoom !== undefined) {
                      view.animate({
                        zoom: zoom + 1,
                        duration: 300, // 300ms smooth animation
                      })
                    }
                  }
                }}
              >
                <img src={Plus} />
              </button>
              <button
                onClick={() => {
                  if (map.current) {
                    const view = map.current.getView()
                    const zoom = view.getZoom()
                    if (zoom !== undefined) {
                      view.animate({
                        zoom: zoom - 1,
                        duration: 300, // 300ms smooth animation
                      })
                    }
                  }
                }}
              >
                <img src={Minus} />
              </button>
            </div>
          </div>
        </div>
        <div className='flex-1'>
          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl'>
            <img src={Users} alt='Pie Chart' />
            {t('Map.farmers')}
          </div>

          {/* Farmers Section */}
          {selectedLand ? (
            <div className='bg-white rounded-[20px] p-6 mt-5'>
              <div className='flex flex-row gap-3 items-center'>
                <img src={Farmer} className='w-20 h-20' alt='Farmer' />
                <h4 className='text-2xl font-semibold'>
                  {selectedLand.land.land_user.name}
                </h4>
                <img src={ShieldStar} alt='Verified' />
              </div>
              <p className='mt-3 text-xl font-medium ml-24'>
                {t('Map.cadastralNumber')}: {selectedLand.land.cad_number}
                <br />
                {t('Map.taxNumber')}: {selectedLand.land.land_user.tax_number}
              </p>
            </div>
          ) : (
            <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-col gap-5 items-center justify-center'>
              {loading ? (
                <div className='text-lg font-semibold'>
                  {t('Map.loading')}...
                </div>
              ) : (
                <>
                  <img src={MapIcon} alt='Map Icon' className='w-16 h-16' />
                  <h3 className='text-lg font-semibold tracking-wide text-center'>
                    {t('Map.selectFieldInstruction')}
                  </h3>
                </>
              )}
            </div>
          )}

          <div className='flex flex-row items-center gap-5 font-montserrat font-bold text-primary text-xl mt-7'>
            <img src={Users} alt='Pie Chart' />
            {t('Map.area')}
          </div>

          {/* Area Section */}
          {selectedLand ? (
            <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-row gap-5 items-end justify-between relative'>
              <div className='flex flex-col justify-between'>
                <div className='font-semibold text-[22px]'>
                  <p>{selectedLand.land.land_area.toFixed(2)} м<sup>2</sup></p>
                  <p>{(selectedLand.land.land_area / 10000).toFixed(2)} {t('Map.hectares')}</p>
                </div>
                <div className='text-[22px] font-medium flex flex-col gap-3 mt-12'>
                  <p className='font-semibold text-primary/60'>{t('Map.yield')}</p>
                  <p>{t('Map.perMonth')} {selectedLand.yield.monthly}</p>
                  <p>{t('Map.per3Months')} {selectedLand.yield.month_3}</p>
                  <p>{t('Map.perYear')} {selectedLand.yield.yearly}</p>
                </div>
              </div>

              {/* Contour Visualization */}
              <div className='flex-1 max-w-md'>
                <div
                  ref={contourContainer}
                  className='w-full h-48 rounded-lg'
                  style={{
                    backgroundColor: 'transparent',
                  }}
                />
              </div>

              <img src={Lattice} className='absolute bottom-0 right-0' alt='Lattice' />
            </div>
          ) : (
            <div className='bg-white rounded-[20px] p-10 mt-5 flex flex-col gap-5 items-center justify-center'>
              {loading ? (
                <div className='text-lg font-semibold'>
                  {t('Map.loading')}...
                </div>
              ) : (
                <>
                  <img src={MapIcon} alt='Map Icon' className='w-16 h-16' />
                  <h3 className='text-lg font-semibold tracking-wide text-center'>
                    {t('Map.selectFieldInstruction')}
                  </h3>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Map