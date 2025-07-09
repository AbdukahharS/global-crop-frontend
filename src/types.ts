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
