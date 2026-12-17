import { ALL_RIDE_STAT_KEYS, DEFAULT_RIDE_STATS_ITEMS, DEFAULT_WIDGETS, LIMITS } from '@shared/defaults'
import { getStrings } from '@shared/i18n'
import type { RideStatKey, WidgetConfig, WidgetType } from '@shared/types/settings'
import { useAppStore } from '@renderer/stores/appStore'
import { Button, Section, Toggle } from './ui'

const LABEL_CUSTOMIZABLE_TYPES = new Set<WidgetType>([
  'power',
  'power3s',
  'power5s',
  'power1m',
  'power5m',
  'power20m',
  'normalizedPower',
  'rideStats',
  'wkg',
  'heartRate',
  'cadence',
  'wbal',
  'workoutGraph'
])

const RIDE_STAT_LABELS: Record<RideStatKey, string> = {
  power5s: '5s Best',
  power1m: '1m Best',
  power5m: '5m Best',
  power20m: '20m Best',
  power60m: '60m Best',
  avgPower: 'Avg Power',
  np: 'NP',
  tss: 'TSS',
  avgWkg: 'Avg W/kg',
  power: 'Power',
  power3s: '3s Power',
  wkg: 'W/kg',
  heartRate: 'Heart Rate',
  cadence: 'Cadence',
  speed: 'Speed',
  wbal: "W'bal",
  grade: 'Grade',
  altitude: 'Altitude',
  rideTime: 'Ride Time',
  lapTime: 'Lap Time',
  lapAvgPower: 'Lap Avg',
  lapNp: 'Lap NP',
  lapAvgHr: 'Lap HR',
  lapAvgCadence: 'Lap Cad',
  prevLapAvgPower: 'Prev Lap'
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  format: (v: number) => string
  onChange: (v: number) => void
}): React.JSX.Element {
  return (
    <label className="flex min-w-0 flex-1 items-center gap-2">
      <span className="w-20 shrink-0 text-xs text-white/50">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="min-w-0 flex-1"
      />
      <span className="w-11 shrink-0 text-right text-xs text-white/80 tabular-nums">{format(value)}</span>
    </label>
  )
}

function PixelField({
  label,
  value,
  min = 0,
  max = 7680,
  onChange
}: {
  label: string
  value: number
  min?: number
  max?: number
  onChange: (next: number) => void
}): React.JSX.Element {
  const clamp = (v: number): number => Math.min(max, Math.max(min, Math.round(v)))
  return (
    <div className="flex items-center gap-1">
      <span className="w-4 text-right text-[11px] font-semibold text-white/45">{label}</span>
      <div className="flex items-center overflow-hidden rounded-md border border-white/15 bg-black/35">
        <button
          type="button"
          title="-1px"
          onClick={() => onChange(clamp(value - 1))}
          className="px-1.5 py-1 text-xs font-bold text-white/60 hover:bg-white/10 hover:text-white"
        >
          -
        </button>
        <input
          type="number"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={(e) => {
            const n = Number(e.target.value)
            if (Number.isFinite(n)) onChange(clamp(n))
          }}
          className="w-14 bg-transparent py-1 text-center text-xs font-semibold text-white tabular-nums outline-none"
        />
        <button
          type="button"
          title="+1px"
          onClick={() => onChange(clamp(value + 1))}
          className="px-1.5 py-1 text-xs font-bold text-white/60 hover:bg-white/10 hover:text-white"
        >
          +
        </button>
      </div>
    </div>
  )
}

export function WidgetsSection({ widgets }: { widgets: WidgetConfig[] }): React.JSX.Element {
  const updateSettings = useAppStore((s) => s.updateSettings)
  const setWidgetsLocal = useAppStore((s) => s.setWidgetsLocal)
  const mapTrailMode = useAppStore((s) => s.settings?.overlay.mapTrailMode ?? 'full')
  const showElevationProfile = useAppStore((s) => s.settings?.overlay.showElevationProfile ?? true)
  const rideStatsItems = useAppStore((s) => s.settings?.overlay.rideStatsItems ?? [...DEFAULT_RIDE_STATS_ITEMS])
  const rideStatsLabels = useAppStore((s) => s.settings?.overlay.rideStatsLabels ?? {})
  const lang = useAppStore((s) => s.settings?.overlay.language)
  const s = getStrings(lang)
  const t = s.widgets
  const labels = s.widgetLabels

  const toggleRideStatItem = (key: RideStatKey): void => {
    const exists = rideStatsItems.includes(key)
    const next = exists ? rideStatsItems.filter((k) => k !== key) : [...rideStatsItems, key]
    if (next.length === 0) return
    void updateSettings({ overlay: { rideStatsItems: next } })
  }

  const updateRideStatLabel = (key: RideStatKey, val: string): void => {
    const next = { ...rideStatsLabels, [key]: val }
    void updateSettings({ overlay: { rideStatsLabels: next } })
  }

  const patchWidget = (id: string, patch: Partial<WidgetConfig>): void => {
    const next = widgets.map((w) => (w.id === id ? { ...w, ...patch } : w))
    setWidgetsLocal(next)
    void updateSettings({ widgets: next })
  }

  const applyToAll = (patch: Partial<WidgetConfig>): void => {
    const next = widgets.map((w) => ({ ...w, ...patch }))
    setWidgetsLocal(next)
    void updateSettings({ widgets: next })
  }

  return (
    <Section
      title={t.title}
      description={t.description}
      actions={
        <div className="flex shrink-0 gap-2">
          <Button onClick={() => void window.overlayApi.setMode('edit')}>{t.editLayout}</Button>
          <Button variant="danger" onClick={() => void window.overlayApi.resetLayout()}>
            {t.resetLayout}
          </Button>
        </div>
      }
    >
      <div className="divide-y divide-white/5">
        {widgets.map((w) => {
          const def = DEFAULT_WIDGETS.find((d) => d.type === w.type)
          return (
            <div key={w.id} className="flex flex-col gap-2.5 py-3">
              <div className="flex items-center gap-4">
                <Toggle
                  checked={w.visible}
                  onChange={(visible) => patchWidget(w.id, { visible })}
                  label={labels[w.type]}
                />
                <span className={`w-44 shrink-0 text-sm font-medium ${w.visible ? 'text-white' : 'text-white/40'}`}>
                  {labels[w.type]}
                </span>
                <Slider
                  label={t.bgOpacity}
                  value={w.bgOpacity}
                  min={LIMITS.bgOpacity[0]}
                  max={LIMITS.bgOpacity[1]}
                  step={0.05}
                  format={(v) => `${Math.round(v * 100)}%`}
                  onChange={(bgOpacity) => patchWidget(w.id, { bgOpacity })}
                />
                <Slider
                  label={t.fontScale}
                  value={w.fontScale}
                  min={LIMITS.fontScale[0]}
                  max={LIMITS.fontScale[1]}
                  step={0.05}
                  format={(v) => `${Math.round(v * 100)}%`}
                  onChange={(fontScale) => patchWidget(w.id, { fontScale })}
                />
                <button
                  type="button"
                  className="shrink-0 text-xs text-white/40 hover:text-white/80"
                  onClick={() =>
                    def &&
                    patchWidget(w.id, {
                      x: def.x,
                      y: def.y,
                      width: def.width,
                      height: def.height,
                      bgOpacity: def.bgOpacity,
                      fontScale: def.fontScale,
                      customLabel: undefined
                    })
                  }
                >
                  {t.defaultBtn}
                </button>
              </div>

              {/* 位置 (X, Y) とサイズ (W, H) の 1px 微調整行 */}
              <div className="flex flex-wrap items-center gap-4 pl-12">
                <span className="text-xs text-white/40">{t.posSizeLabel}</span>
                <PixelField label="X" value={w.x} min={0} max={7680} onChange={(x) => patchWidget(w.id, { x })} />
                <PixelField label="Y" value={w.y} min={0} max={4320} onChange={(y) => patchWidget(w.id, { y })} />
                <PixelField
                  label="W"
                  value={w.width}
                  min={LIMITS.widgetMinWidth}
                  max={3840}
                  onChange={(width) => patchWidget(w.id, { width })}
                />
                <PixelField
                  label="H"
                  value={w.height}
                  min={LIMITS.widgetMinHeight}
                  max={2160}
                  onChange={(height) => patchWidget(w.id, { height })}
                />
              </div>

              {/* カスタム表示ラベル入力欄 */}
              {LABEL_CUSTOMIZABLE_TYPES.has(w.type) && (
                <div className="flex flex-wrap items-center gap-2.5 pl-12">
                  <span className="text-xs text-white/40">{t.customLabelLabel}</span>
                  <input
                    type="text"
                    maxLength={40}
                    placeholder={t.customLabelPlaceholder}
                    value={w.customLabel ?? ''}
                    onChange={(e) => patchWidget(w.id, { customLabel: e.target.value })}
                    className="w-48 rounded-md border border-white/15 bg-black/35 px-2.5 py-1 text-xs text-white outline-none focus:border-orange-400"
                  />
                </div>
              )}

              {/* Ride Stats まとめ表示の項目選択 + 選択中項目の表記名カスタム */}
              {w.type === 'rideStats' && (
                <div className="flex flex-col gap-2 pl-12">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-white/40">{t.rideStatsItemsLabel}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ALL_RIDE_STAT_KEYS.map((key) => {
                        const active = rideStatsItems.includes(key)
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleRideStatItem(key)}
                            className={`cursor-pointer rounded-md border px-2 py-0.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border-orange-400 bg-orange-500/25 text-orange-200'
                                : 'border-white/15 bg-black/30 text-white/50 hover:border-white/30 hover:text-white/80'
                            }`}
                          >
                            {RIDE_STAT_LABELS[key]}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {rideStatsItems.map((key) => (
                      <label key={key} className="flex items-center gap-1.5 text-xs">
                        <span className="w-20 shrink-0 truncate text-white/45">{RIDE_STAT_LABELS[key]}:</span>
                        <input
                          type="text"
                          maxLength={32}
                          placeholder={RIDE_STAT_LABELS[key]}
                          value={rideStatsLabels[key] ?? ''}
                          onChange={(e) => updateRideStatLabel(key, e.target.value)}
                          className="min-w-0 flex-1 rounded border border-white/15 bg-black/35 px-2 py-0.5 text-xs text-white outline-none focus:border-orange-400"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {w.type === 'map' && (
                <div className="flex flex-wrap items-center gap-5 pl-12">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-white/40">{t.mapTrailLabel}</span>
                    <select
                      value={mapTrailMode}
                      onChange={(e) =>
                        void updateSettings({
                          overlay: { mapTrailMode: e.target.value as 'full' | '5m' | '3m' | 'off' }
                        })
                      }
                      className="rounded-md border border-white/15 bg-[#121826] px-2.5 py-1 text-xs text-white outline-none focus:border-orange-400"
                    >
                      <option value="full">{t.trailFull}</option>
                      <option value="5m">{t.trail5m}</option>
                      <option value="3m">{t.trail3m}</option>
                      <option value="off">{t.trailOff}</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <Toggle
                      checked={showElevationProfile}
                      onChange={(v) => void updateSettings({ overlay: { showElevationProfile: v } })}
                      label={t.showElevationLabel}
                    />
                    <span className="text-xs text-white/75">{t.showElevationLabel}</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex gap-2 border-t border-white/5 pt-3">
        <span className="self-center text-xs text-white/40">{t.bulkLabel}</span>
        <Button onClick={() => applyToAll({ visible: true })}>{t.showAll}</Button>
        <Button onClick={() => applyToAll({ bgOpacity: 0 })}>{t.transparentBg}</Button>
        <Button onClick={() => applyToAll({ bgOpacity: 0.55 })}>{t.defaultBg}</Button>
      </div>
    </Section>
  )
}
