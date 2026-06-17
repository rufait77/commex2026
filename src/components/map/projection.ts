// Tiny equirectangular projection over Bangladesh's bounding box → SVG view coords.
// No mapping library needed; good enough for a stylized depiction.

export const VIEW = { w: 600, h: 760, pad: 28 } as const

// Bangladesh bounding box (lon/lat).
const BBOX = { minLon: 87.9, maxLon: 92.8, minLat: 20.7, maxLat: 26.7 }

// Latitude scale correction so the country isn't horizontally stretched.
const LAT_MID = (BBOX.minLat + BBOX.maxLat) / 2
const LON_SCALE = Math.cos((LAT_MID * Math.PI) / 180)

const spanLon = (BBOX.maxLon - BBOX.minLon) * LON_SCALE
const spanLat = BBOX.maxLat - BBOX.minLat

// Fit the bbox into the padded view, preserving aspect ratio.
const innerW = VIEW.w - VIEW.pad * 2
const innerH = VIEW.h - VIEW.pad * 2
const scale = Math.min(innerW / spanLon, innerH / spanLat)
const offsetX = VIEW.pad + (innerW - spanLon * scale) / 2
const offsetY = VIEW.pad + (innerH - spanLat * scale) / 2

export function project(lon: number, lat: number): { x: number; y: number } {
  const x = offsetX + (lon - BBOX.minLon) * LON_SCALE * scale
  const y = offsetY + (BBOX.maxLat - lat) * scale // invert: north is up
  return { x, y }
}

export type Ring = [number, number][]

/** Convert a GeoJSON Polygon ring ([lon,lat][]) to an SVG path string. */
export function ringToPath(ring: Ring): string {
  return (
    ring
      .map(([lon, lat], i) => {
        const { x, y } = project(lon, lat)
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
      })
      .join(' ') + ' Z'
  )
}
