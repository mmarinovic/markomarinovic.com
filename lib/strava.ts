export const STRAVA_FIRST_YEAR = 2025

export type SportCategory = 'run' | 'gym' | 'hike' | 'ride' | 'swim' | 'other'

export interface RouteTrace {
  path: string
  start: [number, number]
  end: [number, number]
}

export interface GpsActivityDisplay {
  kind: 'gps'
  id: number
  name: string
  sportLabel: string
  category: SportCategory
  date: string
  distanceKm: number
  movingTimeSec: number
  elevationM: number
  avgHr?: number
  paceLabel: string
  paceOrSpeed: string
  route: RouteTrace
  elevationLine?: string
  elevationArea?: string
}

export interface IndoorActivityDisplay {
  kind: 'indoor'
  id: number
  name: string
  sportLabel: string
  category: SportCategory
  date: string
  movingTimeSec: number
  avgHr?: number
  maxHr?: number
}

export type ActivityDisplay = GpsActivityDisplay | IndoorActivityDisplay

export interface SportBreakdown {
  category: SportCategory
  label: string
  sessions: number
  activeHours: number
  distanceKm: number
}

export interface CalendarDay {
  date: string
  sessions: number
  movingMin: number
  distanceKm: number
  level: 0 | 1 | 2 | 3 | 4
  summary: string
}

export interface StravaYearLog {
  year: number
  availableYears: number[]
  totals: {
    sessions: number
    activeHours: number
    distanceKm: number
    elevationM: number
    activeDays: number
  }
  sports: SportBreakdown[]
  days: CalendarDay[]
  recent: ActivityDisplay[]
  profileUrl?: string
}

export interface RawStravaActivity {
  id: number
  name: string
  sport_type?: string
  type?: string
  start_date_local: string
  distance: number
  moving_time: number
  total_elevation_gain: number
  average_heartrate?: number
  max_heartrate?: number
  map?: { summary_polyline?: string | null } | null
}

const TOKEN_ENDPOINT = 'https://www.strava.com/oauth/token'
const API_BASE = 'https://www.strava.com/api/v3'

const CATEGORY_LABELS: Record<SportCategory, string> = {
  run: 'Run',
  gym: 'Gym',
  hike: 'Hike',
  ride: 'Ride',
  swim: 'Swim',
  other: 'Other',
}

export function availableStravaYears(now = new Date()): number[] {
  const current = Math.max(STRAVA_FIRST_YEAR, now.getUTCFullYear())
  const years: number[] = []
  for (let y = current; y >= STRAVA_FIRST_YEAR; y--) years.push(y)
  return years
}

export function isValidStravaYear(year: number, now = new Date()): boolean {
  const max = Math.max(STRAVA_FIRST_YEAR, now.getUTCFullYear())
  return Number.isInteger(year) && year >= STRAVA_FIRST_YEAR && year <= max
}

export function isStravaConfigured(): boolean {
  return Boolean(
    process.env.STRAVA_CLIENT_ID &&
      process.env.STRAVA_CLIENT_SECRET &&
      process.env.STRAVA_REFRESH_TOKEN,
  )
}

export function classifySport(raw?: string): { category: SportCategory; label: string } {
  const type = (raw ?? 'Workout').trim()
  switch (type) {
    case 'Run':
      return { category: 'run', label: 'Run' }
    case 'TrailRun':
      return { category: 'run', label: 'Trail run' }
    case 'VirtualRun':
      return { category: 'run', label: 'Treadmill' }
    case 'WeightTraining':
      return { category: 'gym', label: 'Gym' }
    case 'Workout':
    case 'Crossfit':
    case 'HighIntensityIntervalTraining':
    case 'Yoga':
    case 'Pilates':
      return { category: 'gym', label: type === 'Yoga' ? 'Yoga' : 'Workout' }
    case 'Hike':
      return { category: 'hike', label: 'Hike' }
    case 'Walk':
      return { category: 'hike', label: 'Walk' }
    case 'Ride':
    case 'GravelRide':
    case 'MountainBikeRide':
    case 'VirtualRide':
    case 'EBikeRide':
      return { category: 'ride', label: type === 'GravelRide' ? 'Gravel' : type === 'MountainBikeRide' ? 'MTB' : 'Ride' }
    case 'Swim':
      return { category: 'swim', label: 'Swim' }
    default:
      return { category: 'other', label: type.replace(/([a-z])([A-Z])/g, '$1 $2') || 'Activity' }
  }
}

export function decodePolyline(encoded: string): [number, number][] {
  const points: [number, number][] = []
  let index = 0
  let lat = 0
  let lng = 0

  while (index < encoded.length) {
    let shift = 0
    let result = 0
    let byte: number
    do {
      byte = encoded.charCodeAt(index++) - 63
      result |= (byte & 0x1f) << shift
      shift += 5
    } while (byte >= 0x20 && index < encoded.length)
    lat += result & 1 ? ~(result >> 1) : result >> 1

    shift = 0
    result = 0
    do {
      byte = encoded.charCodeAt(index++) - 63
      result |= (byte & 0x1f) << shift
      shift += 5
    } while (byte >= 0x20 && index < encoded.length)
    lng += result & 1 ? ~(result >> 1) : result >> 1

    points.push([lat / 1e5, lng / 1e5])
  }

  return points
}

function projectMercator(lat: number, lng: number): [number, number] {
  const x = (lng + 180) / 360
  const rad = (lat * Math.PI) / 180
  const y = (1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2
  return [x, y]
}

export function polylineToSvgRoute(encoded: string, width = 320, height = 140, pad = 16): RouteTrace | null {
  const decoded = decodePolyline(encoded)
  if (decoded.length < 2) return null

  // Trim endpoints slightly so start/finish points near home are not shown verbatim.
  const trim = decoded.length > 24 ? Math.max(1, Math.floor(decoded.length * 0.04)) : 0
  const trimmed = trim > 0 && decoded.length - trim * 2 >= 2 ? decoded.slice(trim, -trim) : decoded
  const projected = trimmed.map(([lat, lng]) => projectMercator(lat, lng))

  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const [x, y] of projected) {
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (y < minY) minY = y
    if (y > maxY) maxY = y
  }

  const spanX = Math.max(maxX - minX, 1e-9)
  const spanY = Math.max(maxY - minY, 1e-9)
  const scale = Math.min((width - pad * 2) / spanX, (height - pad * 2) / spanY)
  const offsetX = (width - spanX * scale) / 2
  const offsetY = (height - spanY * scale) / 2

  const step = Math.max(1, Math.floor(projected.length / 120))
  const svgPts: [number, number][] = []
  for (let i = 0; i < projected.length; i += step) {
    const [x, y] = projected[i]
    svgPts.push([
      Number((offsetX + (x - minX) * scale).toFixed(1)),
      Number((offsetY + (y - minY) * scale).toFixed(1)),
    ])
  }
  const [lastX, lastY] = projected[projected.length - 1]
  const endPt: [number, number] = [
    Number((offsetX + (lastX - minX) * scale).toFixed(1)),
    Number((offsetY + (lastY - minY) * scale).toFixed(1)),
  ]
  if (svgPts[svgPts.length - 1][0] !== endPt[0] || svgPts[svgPts.length - 1][1] !== endPt[1]) {
    svgPts.push(endPt)
  }

  const d = svgPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ')
  return { path: d, start: svgPts[0], end: svgPts[svgPts.length - 1] }
}

export function altitudeToSvgProfile(altitude: number[], width = 320, height = 26): { line: string; area: string } | null {
  if (altitude.length < 2) return null
  const samples = 48
  const picked: number[] = []
  for (let i = 0; i < samples; i++) {
    const idx = Math.min(altitude.length - 1, Math.round((i / (samples - 1)) * (altitude.length - 1)))
    picked.push(altitude[idx])
  }
  const min = Math.min(...picked)
  const max = Math.max(...picked)
  const span = Math.max(max - min, 1)
  const pts = picked.map((v, i) => {
    const x = Number(((i / (picked.length - 1)) * width).toFixed(1))
    const y = Number((height - 3 - ((v - min) / span) * (height - 6)).toFixed(1))
    return [x, y] as const
  })
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ')
  return { line, area: `${line} L${width} ${height} L0 ${height} Z` }
}

function formatPaceOrSpeed(category: SportCategory, distanceM: number, movingTimeSec: number): { label: string; value: string } {
  if (distanceM <= 0 || movingTimeSec <= 0) return { label: 'Avg Pace', value: '—' }
  if (category === 'ride') {
    const kmh = distanceM / 1000 / (movingTimeSec / 3600)
    return { label: 'Avg Speed', value: `${kmh.toFixed(1)} km/h` }
  }
  if (category === 'swim') {
    const secPer100 = movingTimeSec / (distanceM / 100)
    const m = Math.floor(secPer100 / 60)
    const s = Math.round(secPer100 % 60)
    return { label: 'Avg Pace', value: `${m}:${String(s).padStart(2, '0')} /100m` }
  }
  const secPerKm = movingTimeSec / (distanceM / 1000)
  const m = Math.floor(secPerKm / 60)
  const s = Math.round(secPerKm % 60)
  return { label: 'Avg Pace', value: `${m}:${String(s).padStart(2, '0')} /km` }
}

function intensityLevel(movingMin: number, distanceKm: number, hasLongEffort: boolean): 0 | 1 | 2 | 3 | 4 {
  if (movingMin <= 0) return 0
  if (hasLongEffort || movingMin >= 110 || distanceKm >= 20) return 4
  if (movingMin >= 65 || distanceKm >= 11) return 3
  if (movingMin >= 35 || distanceKm >= 5) return 2
  return 1
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function buildStravaYearLog(
  year: number,
  rawActivities: RawStravaActivity[],
  availableYears: number[],
  latestElevation?: number[] | null,
  athleteId?: string,
): StravaYearLog {
  const sorted = rawActivities.toSorted((a, b) => b.start_date_local.localeCompare(a.start_date_local))

  let totalSec = 0
  let totalDistM = 0
  let totalElevM = 0
  const sportMap = new Map<SportCategory, { sessions: number; sec: number; distM: number }>()
  const byDay = new Map<string, { sessions: number; sec: number; distM: number; sports: Set<string>; long: boolean }>()

  for (const act of sorted) {
    const { category, label } = classifySport(act.sport_type || act.type)
    const sec = Math.max(0, act.moving_time || 0)
    const distM = Math.max(0, act.distance || 0)
    const elevM = Math.max(0, act.total_elevation_gain || 0)

    totalSec += sec
    totalDistM += distM
    totalElevM += elevM

    const sp = sportMap.get(category) ?? { sessions: 0, sec: 0, distM: 0 }
    sp.sessions += 1
    sp.sec += sec
    sp.distM += distM
    sportMap.set(category, sp)

    const dayKey = act.start_date_local.slice(0, 10)
    const d = byDay.get(dayKey) ?? { sessions: 0, sec: 0, distM: 0, sports: new Set<string>(), long: false }
    d.sessions += 1
    d.sec += sec
    d.distM += distM
    d.sports.add(label)
    if (distM >= 20000 || elevM >= 700 || sec >= 6600) d.long = true
    byDay.set(dayKey, d)
  }

  const sports: SportBreakdown[] = [...sportMap.entries()]
    .map(([category, v]) => ({
      category,
      label: CATEGORY_LABELS[category],
      sessions: v.sessions,
      activeHours: Number((v.sec / 3600).toFixed(1)),
      distanceKm: Number((v.distM / 1000).toFixed(1)),
    }))
    .toSorted((a, b) => b.sessions - a.sessions)

  // Full calendar from Jan 1 through Dec 31 of the selected year.
  const days: CalendarDay[] = []
  const startTs = Date.UTC(year, 0, 1)
  const endTs = Date.UTC(year, 11, 31)
  for (let ts = startTs; ts <= endTs; ts += 86_400_000) {
    const cursor = new Date(ts)
    const date = toIsoDate(cursor.getUTCFullYear(), cursor.getUTCMonth(), cursor.getUTCDate())
    const entry = byDay.get(date)
    if (!entry) {
      days.push({ date, sessions: 0, movingMin: 0, distanceKm: 0, level: 0, summary: 'Rest' })
    } else {
      const movingMin = Math.round(entry.sec / 60)
      const distanceKm = Number((entry.distM / 1000).toFixed(1))
      const parts = [[...entry.sports].join(' + ')]
      if (distanceKm > 0) parts.push(`${distanceKm} km`)
      parts.push(`${movingMin} min`)
      days.push({
        date,
        sessions: entry.sessions,
        movingMin,
        distanceKm,
        level: intensityLevel(movingMin, distanceKm, entry.long),
        summary: parts.join(' · '),
      })
    }
  }

  const recent: ActivityDisplay[] = []
  let attachedElevation = false
  for (const act of sorted.slice(0, 6)) {
    const { category, label } = classifySport(act.sport_type || act.type)
    const poly = act.map?.summary_polyline
    const route = poly ? polylineToSvgRoute(poly) : null

    if (route && act.distance > 0) {
      const pace = formatPaceOrSpeed(category, act.distance, act.moving_time)
      const profile = !attachedElevation && latestElevation ? altitudeToSvgProfile(latestElevation) : null
      if (profile) attachedElevation = true
      recent.push({
        kind: 'gps',
        id: act.id,
        name: act.name,
        sportLabel: label,
        category,
        date: act.start_date_local.slice(0, 10),
        distanceKm: Number((act.distance / 1000).toFixed(1)),
        movingTimeSec: Math.round(act.moving_time),
        elevationM: Math.round(act.total_elevation_gain || 0),
        avgHr: act.average_heartrate ? Math.round(act.average_heartrate) : undefined,
        paceLabel: pace.label,
        paceOrSpeed: pace.value,
        route,
        elevationLine: profile?.line,
        elevationArea: profile?.area,
      })
    } else {
      recent.push({
        kind: 'indoor',
        id: act.id,
        name: act.name,
        sportLabel: label,
        category,
        date: act.start_date_local.slice(0, 10),
        movingTimeSec: Math.round(act.moving_time),
        avgHr: act.average_heartrate ? Math.round(act.average_heartrate) : undefined,
        maxHr: act.max_heartrate ? Math.round(act.max_heartrate) : undefined,
      })
    }
  }

  return {
    year,
    availableYears,
    totals: {
      sessions: sorted.length,
      activeHours: Number((totalSec / 3600).toFixed(1)),
      distanceKm: Math.round(totalDistM / 1000),
      elevationM: Math.round(totalElevM),
      activeDays: byDay.size,
    },
    sports,
    days,
    recent,
    profileUrl: athleteId ? `https://www.strava.com/athletes/${athleteId}` : undefined,
  }
}

let cachedToken: { value: string; expiresAt: number } | null = null

async function getAccessToken(): Promise<string> {
  const nowSec = Math.floor(Date.now() / 1000)
  if (cachedToken && cachedToken.expiresAt - 120 > nowSec) {
    return cachedToken.value
  }

  const res = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.STRAVA_CLIENT_ID,
      client_secret: process.env.STRAVA_CLIENT_SECRET,
      refresh_token: process.env.STRAVA_REFRESH_TOKEN,
      grant_type: 'refresh_token',
    }),
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error(`Strava token refresh failed (${res.status})`)
  }

  const data = (await res.json()) as { access_token: string; expires_at: number }
  cachedToken = { value: data.access_token, expiresAt: data.expires_at }
  return data.access_token
}

async function fetchYearActivities(token: string, year: number, revalidate: number): Promise<RawStravaActivity[]> {
  const after = Math.floor(Date.UTC(year, 0, 1, 0, 0, 0) / 1000) - 1
  const before = Math.floor(Date.UTC(year + 1, 0, 1, 0, 0, 0) / 1000)
  const all: RawStravaActivity[] = []

  for (let page = 1; page <= 5; page++) {
    const url = `${API_BASE}/athlete/activities?after=${after}&before=${before}&per_page=200&page=${page}`
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate },
    })
    if (!res.ok) {
      throw new Error(`Strava activities fetch failed (${res.status})`)
    }
    const batch = (await res.json()) as RawStravaActivity[]
    all.push(...batch)
    if (batch.length < 200) break
  }

  return all
}

async function fetchAltitudeStream(token: string, activityId: number, revalidate: number): Promise<number[] | null> {
  try {
    const url = `${API_BASE}/activities/${activityId}/streams?keys=altitude&key_by_type=true`
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate },
    })
    if (!res.ok) return null
    const data = (await res.json()) as { altitude?: { data?: number[] } }
    return Array.isArray(data.altitude?.data) ? data.altitude.data : null
  } catch {
    return null
  }
}

export async function getStravaYearLog(year: number): Promise<StravaYearLog | null> {
  if (!isStravaConfigured() || !isValidStravaYear(year)) return null
  const years = availableStravaYears()
  const isCurrentYear = year === years[0]
  const revalidate = isCurrentYear ? 3600 : 86400

  try {
    const token = await getAccessToken()
    const activities = await fetchYearActivities(token, year, revalidate)
    const latestGps = activities
      .toSorted((a, b) => b.start_date_local.localeCompare(a.start_date_local))
      .find((a) => Boolean(a.map?.summary_polyline) && a.distance > 0)

    const altitude = latestGps ? await fetchAltitudeStream(token, latestGps.id, revalidate) : null
    return buildStravaYearLog(year, activities, years, altitude, process.env.STRAVA_ATHLETE_ID)
  } catch {
    return null
  }
}

export async function getInitialStravaLog(): Promise<StravaYearLog | null> {
  if (!isStravaConfigured()) return null
  const years = availableStravaYears()
  const current = await getStravaYearLog(years[0])
  if (!current) return null
  // On early Jan days with no sessions yet, fall back to the previous year so the log isn't empty on load.
  if (current.totals.sessions === 0 && years.length > 1) {
    const previous = await getStravaYearLog(years[1])
    if (previous && previous.totals.sessions > 0) return previous
  }
  return current
}
