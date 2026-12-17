import { DEFAULT_RIDE_STATS_ITEMS } from '@shared/defaults'
import type { RideStatKey } from '@shared/types/settings'
import { fmtDuration, fmtFixed, fmtInt } from '@renderer/lib/format'
import { scaledFont, WidgetShell, type WidgetProps } from './WidgetShell'

interface StatRow {
  key: RideStatKey
  defaultLabel: string
  value: string
  unit?: string
  highlight?: boolean
}

/**
 * 選択した全メトリクスをスッキリ1枚にまとめて表示するカスタムまとめウィジェット。
 * 表示項目の ON/OFF および各項目の表記名を自由にカスタマイズ可能。
 */
export function RideStatsWidget({ config, metrics, settings }: WidgetProps): React.JSX.Element {
  const fmtW = (v: number | null | undefined): { value: string; unit?: string } => {
    const s = fmtInt(v)
    return s === '--' ? { value: '--' } : { value: s, unit: 'W' }
  }

  const speedKph = metrics?.speed != null ? metrics.speed * 3.6 : null
  const hrStr = fmtInt(metrics?.heartRate)
  const cadStr = fmtInt(metrics?.cadence)
  const tssStr = metrics?.tss != null ? String(Math.round(metrics.tss)) : '--'
  const wbalStr = metrics?.wBal != null ? String(Math.round(metrics.wBal.pct)) : '--'
  const gradeStr = metrics?.world?.gradePct != null ? metrics.world.gradePct.toFixed(1) : '--'
  const altStr = metrics?.world?.altitudeM != null ? String(Math.round(metrics.world.altitudeM)) : '--'

  const allRows: Record<RideStatKey, StatRow> = {
    power: { key: 'power', defaultLabel: 'Power', ...fmtW(metrics?.power) },
    power3s: { key: 'power3s', defaultLabel: '3s Power', ...fmtW(metrics?.power3s) },
    power5s: { key: 'power5s', defaultLabel: '5s Best', ...fmtW(metrics?.power5s) },
    power1m: { key: 'power1m', defaultLabel: '1m Best', ...fmtW(metrics?.power1m) },
    power5m: { key: 'power5m', defaultLabel: '5m Best', ...fmtW(metrics?.power5m) },
    power20m: { key: 'power20m', defaultLabel: '20m Best', ...fmtW(metrics?.power20m) },
    power60m: { key: 'power60m', defaultLabel: '60m Best', ...fmtW(metrics?.power60m) },
    avgPower: { key: 'avgPower', defaultLabel: 'Avg Power', ...fmtW(metrics?.avgPower) },
    np: { key: 'np', defaultLabel: 'NP', ...fmtW(metrics?.normalizedPower) },
    tss: {
      key: 'tss',
      defaultLabel: 'TSS',
      value: tssStr,
      unit: tssStr === '--' ? undefined : 'TSS'
    },
    wkg: {
      key: 'wkg',
      defaultLabel: 'W/kg',
      value: metrics?.wkg != null ? fmtFixed(metrics.wkg, 1) : '--',
      unit: metrics?.wkg != null ? 'W/kg' : undefined
    },
    avgWkg: {
      key: 'avgWkg',
      defaultLabel: 'Avg W/kg',
      value: metrics?.avgWkg != null ? fmtFixed(metrics.avgWkg, 2) : '--',
      unit: metrics?.avgWkg != null ? 'AVG' : undefined
    },
    heartRate: {
      key: 'heartRate',
      defaultLabel: 'Heart Rate',
      value: hrStr,
      unit: hrStr === '--' ? undefined : 'bpm'
    },
    cadence: {
      key: 'cadence',
      defaultLabel: 'Cadence',
      value: cadStr,
      unit: cadStr === '--' ? undefined : 'rpm'
    },
    speed: {
      key: 'speed',
      defaultLabel: 'Speed',
      value: speedKph != null ? fmtFixed(speedKph, 1) : '--',
      unit: speedKph != null ? 'km/h' : undefined
    },
    wbal: {
      key: 'wbal',
      defaultLabel: "W'bal",
      value: wbalStr,
      unit: wbalStr === '--' ? undefined : '%'
    },
    grade: {
      key: 'grade',
      defaultLabel: 'Grade',
      value: gradeStr,
      unit: gradeStr === '--' ? undefined : '%'
    },
    altitude: {
      key: 'altitude',
      defaultLabel: 'Altitude',
      value: altStr,
      unit: altStr === '--' ? undefined : 'm'
    },
    rideTime: {
      key: 'rideTime',
      defaultLabel: 'Ride Time',
      value: fmtDuration(metrics?.rideElapsedMs ?? 0)
    },
    lapTime: {
      key: 'lapTime',
      defaultLabel: 'Lap Time',
      value: fmtDuration(metrics?.currentLap.elapsedMs ?? 0)
    },
    lapAvgPower: {
      key: 'lapAvgPower',
      defaultLabel: 'Lap Avg',
      ...fmtW(metrics?.currentLap.avgPower)
    },
    lapNp: {
      key: 'lapNp',
      defaultLabel: 'Lap NP',
      ...fmtW(metrics?.currentLap.normalizedPower)
    },
    lapAvgHr: {
      key: 'lapAvgHr',
      defaultLabel: 'Lap HR',
      value: fmtInt(metrics?.currentLap.avgHeartRate),
      unit: metrics?.currentLap.avgHeartRate != null ? 'bpm' : undefined
    },
    lapAvgCadence: {
      key: 'lapAvgCadence',
      defaultLabel: 'Lap Cad',
      value: fmtInt(metrics?.currentLap.avgCadence),
      unit: metrics?.currentLap.avgCadence != null ? 'rpm' : undefined
    },
    prevLapAvgPower: {
      key: 'prevLapAvgPower',
      defaultLabel: 'Prev Lap',
      ...fmtW(metrics?.previousLap?.avgPower)
    }
  }

  const customLabels = settings.overlay.rideStatsLabels ?? {}
  const selectedKeys =
    settings.overlay.rideStatsItems && settings.overlay.rideStatsItems.length > 0
      ? settings.overlay.rideStatsItems
      : DEFAULT_RIDE_STATS_ITEMS
  const rows = selectedKeys.map((k) => allRows[k]).filter(Boolean)

  // 行数に応じて文字サイズを自動最適化
  const count = Math.max(2, rows.length)
  const labelCqh = Math.min(13, Math.max(6.2, 54 / count))
  const valueCqh = Math.min(14.5, Math.max(6.8, 60 / count))
  const unitCqh = Math.min(9.5, Math.max(5, 40 / count))

  return (
    <WidgetShell config={config}>
      <div className="flex h-full flex-col justify-evenly px-[7%] py-[5%]">
        {config.customLabel?.trim() && (
          <div
            className="text-center font-bold tracking-wide text-white/90"
            style={{ fontSize: scaledFont(config, Math.min(12, labelCqh * 1.1), 11) }}
          >
            {config.customLabel.trim()}
          </div>
        )}
        {rows.map((row) => {
          const label = customLabels[row.key]?.trim() || row.defaultLabel
          return (
            <div key={row.key} className="flex items-baseline justify-between gap-2 leading-tight">
              <span
                className={`truncate font-bold ${row.highlight ? 'text-orange-300' : 'text-white/90'}`}
                style={{ fontSize: scaledFont(config, labelCqh, 10) }}
              >
                {label}
              </span>
              <span className="flex shrink-0 items-baseline gap-1 font-extrabold tabular-nums">
                <span
                  className={
                    row.value === '--'
                      ? 'text-white/50'
                      : row.highlight
                        ? 'text-orange-300'
                        : 'text-white'
                  }
                  style={{ fontSize: scaledFont(config, valueCqh, 10) }}
                >
                  {row.value}
                </span>
                {row.unit && (
                  <span
                    className={`font-bold ${row.highlight ? 'text-orange-300/80' : 'text-white/75'}`}
                    style={{ fontSize: scaledFont(config, unitCqh, 8) }}
                  >
                    {row.unit}
                  </span>
                )}
              </span>
            </div>
          )
        })}
      </div>
    </WidgetShell>
  )
}
