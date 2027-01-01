import { NextResponse } from 'next/server'
import { availableStravaYears, getStravaYearLog, isStravaConfigured, isValidStravaYear } from '@/lib/strava'

export async function GET(request: Request) {
  if (!isStravaConfigured()) {
    return NextResponse.json({ error: 'Strava is not configured' }, { status: 503 })
  }

  const { searchParams } = new URL(request.url)
  const rawYear = searchParams.get('year')
  const years = availableStravaYears()
  const year = rawYear ? Number(rawYear) : years[0]

  if (!isValidStravaYear(year)) {
    return NextResponse.json(
      { error: `Invalid year. Supported: ${years.join(', ')}` },
      { status: 400 },
    )
  }

  const log = await getStravaYearLog(year)
  if (!log) {
    return NextResponse.json({ error: 'Failed to load Strava activities' }, { status: 502 })
  }

  const maxAge = year === years[0] ? 3600 : 86400
  return NextResponse.json(log, {
    headers: {
      'Cache-Control': `public, s-maxage=${maxAge}, stale-while-revalidate=86400`,
    },
  })
}
