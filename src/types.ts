export interface Region {
  id: number
  name: string
  soato: string
  area: number
  cad_fix: string
}

export interface District {
  id: number
  name: string
  soato: string
  area: number
  cad_fix: string
  region: number
}

export interface CropStatistics {
  crop_id: number
  crop_name: string
  total_sown_area: number
  total_land_owners: number
  total_registered_lands: number
  total_contours: number
  percentage_well_grown_fields: number
  percentage_grown_fields: number
  percentage_poorly_grown_fields: number
  percentage_unplanted_fields: number
}

export interface StatisticsResponse {
  success: boolean
  message: string
  data: CropStatistics[]
}
