import type { Region, District } from '../types'

// Define the desired order of regions
const REGION_ORDER = [
  'Qoraqalpog\'iston Respublikasi',
  'Andijon',
  'Buxoro',
  'Jizzax',
  'Qashqadaryo',
  'Navoiy',
  'Namangan',
  'Samarqand',
  'Sirdaryo',
  'Surxondaryo',
  'Toshkent',
  'Farg\'ona',
  'Xorazm'
]

/**
 * Processes regions data by filtering out 'Toshkent sh' and ordering them
 * according to the specified sequence
 */
export function processRegions(regions: Region[]): Region[] {
  // Filter out 'Toshkent sh' (soato: '1726')
  const filteredRegions = regions.filter(region => region.soato !== '1726')

  // Sort regions according to the defined order
  return filteredRegions.sort((a, b) => {
    const indexA = REGION_ORDER.indexOf(a.name)
    const indexB = REGION_ORDER.indexOf(b.name)

    // If both regions are in the order array, sort by their position
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB
    }

    // If only one region is in the order array, prioritize it
    if (indexA !== -1) return -1
    if (indexB !== -1) return 1

    // If neither region is in the order array, maintain original order
    return 0
  })
}

/**
 * Processes districts data by filtering out cities (districts ending with "sh")
 * and specific excluded districts, then sorting them alphabetically by name
 */
export function processDistricts(districts: District[]): District[] {
  const excludedDistricts = ["Bo'stonliq", "Qibray", "Yangiobod", "Tomdi"]

  return districts
    .filter(district => {
      const trimmedName = district.name.trim()
      return !trimmedName.endsWith('sh') && !excludedDistricts.includes(trimmedName)
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}