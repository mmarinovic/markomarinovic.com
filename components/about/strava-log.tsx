'use client'

import Link from 'next/link'
import { useMemo, useRef, useState } from 'react'
import type { ActivityDisplay, CalendarDay, StravaYearLog } from '@/lib/strava'

const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

function formatIsoDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return y && m && d ? shortDate.format(Date.UTC(y, m - 1, d)) : iso
}

function formatDuration(sec: number) {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${m}:${String(s).padStart(2, '0')}`
}

function buildWeekColumns(days: CalendarDay[]): (CalendarDay | null)[][] {
  if (days.length === 0) return []
  const first = new Date(`${days[0].date}T00:00:00Z`)
  // Monday = 0 .. Sunday = 6
  const leadPad = (first.getUTCDay() + 6) % 7
  const padded: (CalendarDay | null)[] = [...Array.from<null>({ length: leadPad }).fill(null), ...days]
  const weeks: (CalendarDay | null)[][] = []
  for (let i = 0; i < padded.length; i += 7) {
    const col = padded.slice(i, i + 7)
    while (col.length < 7) col.push(null)
    weeks.push(col)
  }
  return weeks
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function ActivityVisual({ activity, yearSessions }: { activity: ActivityDisplay; yearSessions: number }) {
  if (activity.kind === 'gps') {
    return (
      <div className="route-canvas">
        <div className="route-top">
          <span>
            <b>FIG. 01</b> — ROUTE TRACE
          </span>
          <span>{activity.sportLabel.toUpperCase()}</span>
        </div>

        <svg className="route-svg" viewBox="0 0 320 140" aria-label={`Route trace for ${activity.name}`}>
          <path className="route-path-bg" d={activity.route.path} />
          <path
            key={activity.id}
            className="route-path-fg"
            d={activity.route.path}
            pathLength={1}
            strokeDasharray={1}
          />
          <circle cx={activity.route.start[0]} cy={activity.route.start[1]} r={3.5} fill="#ffffff" />
          <circle cx={activity.route.end[0]} cy={activity.route.end[1]} r={4.5} fill="#ff3b14" />
        </svg>

        <div className="route-elev-wrap">
          <div className="route-elev-label">
            <span>ELEVATION</span>
            <span>+{activity.elevationM.toLocaleString('en-US')} m</span>
          </div>
          {activity.elevationLine && activity.elevationArea ? (
            <svg viewBox="0 0 320 26" className="elev-svg" aria-hidden="true">
              <path className="elev-fill" d={activity.elevationArea} />
              <path className="elev-line" d={activity.elevationLine} />
            </svg>
          ) : (
            <div className="route-elev-flat">
              <span>{activity.distanceKm} km logged · normalized SVG (no coordinates)</span>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="route-canvas indoor-canvas">
      <div className="route-top">
        <span>
          <b>FIG. 01</b> — INDOOR SESSION
        </span>
        <span>{activity.sportLabel.toUpperCase()}</span>
      </div>

      <div className="indoor-center">
        <span className="indoor-time">{formatDuration(activity.movingTimeSec)}</span>
        <span className="indoor-sub">
          {activity.avgHr ? `AVG ${activity.avgHr} BPM` : 'NO GPS · DURATION LOGGED'}
          {activity.maxHr ? ` · MAX ${activity.maxHr} BPM` : ''}
        </span>
      </div>

      <div className="route-elev-wrap">
        <div className="route-elev-label">
          <span>YEAR SESSIONS</span>
          <span>{yearSessions} TOTAL</span>
        </div>
      </div>
    </div>
  )
}

export function StravaLog({ initial }: { initial: StravaYearLog }) {
  const cacheRef = useRef<Map<number, StravaYearLog>>(new Map([[initial.year, initial]]))
  const [log, setLog] = useState<StravaYearLog>(initial)
  const [loadingYear, setLoadingYear] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activityIdx, setActivityIdx] = useState(0)
  const [hoveredDay, setHoveredDay] = useState<CalendarDay | null>(null)

  const weeks = useMemo(() => buildWeekColumns(log.days), [log.days])
  const selectedActivity = log.recent[activityIdx] ?? log.recent[0] ?? null

  async function selectYear(year: number) {
    if (year === log.year && !loadingYear) return
    setError(null)
    setHoveredDay(null)
    setActivityIdx(0)

    const cached = cacheRef.current.get(year)
    if (cached) {
      setLog(cached)
      return
    }

    setLoadingYear(year)
    try {
      const res = await fetch(`/api/strava?year=${year}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const next = (await res.json()) as StravaYearLog
      cacheRef.current.set(year, next)
      setLog(next)
    } catch {
      setError(`Could not load ${year} from Strava.`)
    } finally {
      setLoadingYear(null)
    }
  }

  return (
    <section className="sec" aria-labelledby="training-log-heading">
      <div className="sec-head">
        <div>
          <h2 id="training-log-heading" className="sec-title">
            Training log
          </h2>
          <p className="sec-sub">Every run, gym session, hike and ride logged on Strava since 1 Jan {log.year}.</p>
        </div>

        <fieldset className="year-picker border-0 p-0 m-0 min-w-0">
          <legend className="sr-only">Select training year</legend>
          {log.availableYears.map((y) => (
            <button
              key={y}
              type="button"
              className="year-btn"
              aria-pressed={log.year === y}
              disabled={loadingYear !== null}
              onClick={() => selectYear(y)}
            >
              {loadingYear === y ? `${y}…` : y}
            </button>
          ))}
        </fieldset>
      </div>

      {error && <p className="strava-err">{error}</p>}

      <div className="strava" aria-busy={loadingYear !== null}>
        <div className="kpi-row">
          <div className="kpi">
            <div className="kpi-l">Sessions ({log.year})</div>
            <div className="kpi-n">{log.totals.sessions}</div>
            <div className="kpi-s">{log.totals.activeDays} active days</div>
          </div>
          <div className="kpi">
            <div className="kpi-l">Active Time</div>
            <div className="kpi-n">{log.totals.activeHours} h</div>
            <div className="kpi-s">All sports from 1 Jan</div>
          </div>
          <div className="kpi">
            <div className="kpi-l">Distance</div>
            <div className="kpi-n">{log.totals.distanceKm.toLocaleString('en-US')} km</div>
            <div className="kpi-s">+{log.totals.elevationM.toLocaleString('en-US')} m climb</div>
          </div>
          <div className="kpi">
            <div className="kpi-l">Marathon PB</div>
            <div className="kpi-n acc">3:19:55</div>
            <div className="kpi-s">
              <Link className="ln" href="/texts/my-2025-marathon">
                Split Marathon 2025
              </Link>
            </div>
          </div>
        </div>

        {log.sports.length > 0 && (
          <div className="sport-strip" aria-label="Breakdown by sport">
            {log.sports.map((sport) => (
              <div key={sport.category} className="sport-chip">
                <span className="sport-chip-k">{sport.label}</span>
                <span className="sport-chip-v">
                  {sport.sessions}
                  {sport.distanceKm > 0 ? ` · ${Math.round(sport.distanceKm)} km` : ` · ${sport.activeHours} h`}
                </span>
              </div>
            ))}
          </div>
        )}

        {selectedActivity ? (
          <div className="route-grid">
            <ActivityVisual activity={selectedActivity} yearSessions={log.totals.sessions} />

            <div className="act-info">
              <div>
                <fieldset className="act-tabs border-0 p-0 m-0 min-w-0">
                  <legend className="sr-only">Recent activities in {log.year}</legend>
                  {log.recent.map((act, idx) => (
                    <button
                      key={act.id}
                      type="button"
                      className="act-tab"
                      aria-pressed={idx === activityIdx}
                      onClick={() => setActivityIdx(idx)}
                    >
                      {idx === 0 ? 'Latest' : act.sportLabel}
                    </button>
                  ))}
                </fieldset>
                <div className="act-head">
                  <div className="act-name">{selectedActivity.name}</div>
                  <div className="act-meta">
                    {selectedActivity.sportLabel.toUpperCase()} · {formatIsoDate(selectedActivity.date).toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="act-stats">
                {selectedActivity.kind === 'gps' ? (
                  <>
                    <div>
                      <span className="as-k">Distance</span>
                      <span className="as-v">{selectedActivity.distanceKm} km</span>
                    </div>
                    <div>
                      <span className="as-k">{selectedActivity.paceLabel}</span>
                      <span className="as-v">{selectedActivity.paceOrSpeed}</span>
                    </div>
                    <div>
                      <span className="as-k">Moving Time</span>
                      <span className="as-v">{formatDuration(selectedActivity.movingTimeSec)}</span>
                    </div>
                    <div>
                      <span className="as-k">{selectedActivity.avgHr ? 'Avg HR' : 'Elevation'}</span>
                      <span className="as-v">
                        {selectedActivity.avgHr ? `${selectedActivity.avgHr} bpm` : `+${selectedActivity.elevationM} m`}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <span className="as-k">Duration</span>
                      <span className="as-v">{formatDuration(selectedActivity.movingTimeSec)}</span>
                    </div>
                    <div>
                      <span className="as-k">Type</span>
                      <span className="as-v">{selectedActivity.sportLabel}</span>
                    </div>
                    <div>
                      <span className="as-k">Avg HR</span>
                      <span className="as-v">{selectedActivity.avgHr ? `${selectedActivity.avgHr} bpm` : '—'}</span>
                    </div>
                    <div>
                      <span className="as-k">Max HR</span>
                      <span className="as-v">{selectedActivity.maxHr ? `${selectedActivity.maxHr} bpm` : '—'}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="strava-empty">No activities logged yet in {log.year}. Pick another year above.</div>
        )}

        <div className="heat">
          <div className="heat-top">
            <span>
              {log.year} CALENDAR (1 JAN – 31 DEC)
            </span>
            <span className="heat-readout">
              {hoveredDay ? `${formatIsoDate(hoveredDay.date)} · ${hoveredDay.summary}` : 'Hover or tap a day'}
            </span>
          </div>

          <div className="heat-scroll">
            <div className="heat-months" aria-hidden="true">
              {MONTH_LABELS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <ol className="heat-weeks" aria-label={`Daily activity grid for ${log.year}`}>
              {weeks.map((week, wi) => (
                <li key={wi} className="heat-col">
                  {week.map((day, di) =>
                    day ? (
                      <button
                        key={day.date}
                        type="button"
                        className={`cell ${day.level ? `l${day.level}` : ''}`}
                        aria-label={`${formatIsoDate(day.date)}: ${day.summary}`}
                        title={`${formatIsoDate(day.date)} · ${day.summary}`}
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        onClick={() => setHoveredDay(day)}
                      />
                    ) : (
                      <span key={`pad-${wi}-${di}`} className="cell pad" aria-hidden="true" />
                    ),
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="heat-foot">
            <span>
              {log.profileUrl ? (
                <a className="ln" href={log.profileUrl} target="_blank" rel="noopener noreferrer">
                  Powered by Strava
                </a>
              ) : (
                'Powered by Strava'
              )}{' '}
              · All sports · No GPS coordinates exposed
            </span>
            <span className="legend">
              <span>Rest</span>
              <i className="leg-0" />
              <i className="leg-1" />
              <i className="leg-2" />
              <i className="leg-3" />
              <i className="leg-4" />
              <span>Long / Race</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
