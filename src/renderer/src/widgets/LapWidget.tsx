import { useEffect } from 'react'
import { fmtDuration, fmtInt } from '@renderer/lib/format'
import { useAppStore } from '@renderer/stores/appStore'
import { scaledFont, WidgetShell, type WidgetProps } from './WidgetShell'

export function LapWidget({ config, metrics, settings }: WidgetProps): React.JSX.Element {
  const lap = metrics?.currentLap
  const prev = metrics?.previousLap ?? null
  const isEditMode = useAppStore((s) => s.mode === 'edit')
  const isJa = (settings.overlay.language ?? 'ja') === 'ja'

  useEffect(() => {
    return () => {
      void window.overlayApi.setOverlayInteractive(false)
    }
  }, [])

  return (
    <WidgetShell config={config}>
      <div
        className="flex h-full flex-col justify-center gap-[4%] px-[6%]"
        onMouseEnter={() => {
          if (!isEditMode) void window.overlayApi.setOverlayInteractive(true)
        }}
        onMouseLeave={() => {
          if (!isEditMode) void window.overlayApi.setOverlayInteractive(false)
        }}
      >
        <div className="flex items-center justify-between gap-2 leading-none" style={{ fontSize: scaledFont(config, 12.5, 6) }}>
          <span className="font-semibold tracking-widest text-white/75">LAP {lap?.index ?? 1}</span>
          <div className="flex items-center gap-2">
            <span className="text-white/50 tabular-nums">RIDE {fmtDuration(metrics?.rideElapsedMs ?? 0)}</span>
            {!isEditMode && (
              <button
                type="button"
                title={isJa ? '手動でラップを切る' : 'Mark Manual Lap'}
                onClick={(e) => {
                  e.stopPropagation()
                  void window.overlayApi.markLap()
                }}
                className="no-widget-drag cursor-pointer rounded bg-orange-500/85 px-1.5 py-0.5 text-[0.8em] font-bold text-white shadow transition-colors hover:bg-orange-400"
              >
                + LAP
              </button>
            )}
          </div>
        </div>

        <div className="font-bold leading-none text-white tabular-nums" style={{ fontSize: scaledFont(config, 34, 17) }}>
          {fmtDuration(lap?.elapsedMs ?? 0)}
        </div>

        <div className="flex flex-wrap items-baseline gap-x-[0.9em] gap-y-0.5 leading-none tabular-nums" style={{ fontSize: scaledFont(config, 14, 7) }}>
          <span>
            <span className="text-white/60">AVG </span>
            <span className="font-bold text-white">{fmtInt(lap?.avgPower)}</span>
            <span className="text-white/60">W</span>
          </span>
          <span>
            <span className="text-white/60">NP </span>
            <span className="font-bold text-white">{fmtInt(lap?.normalizedPower)}</span>
            <span className="text-white/60">W</span>
          </span>
          <span>
            <span className="text-white/60">HR </span>
            <span className="font-semibold text-white">{fmtInt(lap?.avgHeartRate)}</span>
          </span>
          <span>
            <span className="text-white/60">CAD </span>
            <span className="font-semibold text-white">{fmtInt(lap?.avgCadence)}</span>
          </span>
        </div>

        {prev && (
          <div className="truncate leading-none text-white/55 tabular-nums" style={{ fontSize: scaledFont(config, 10.5, 5.5) }}>
            {isJa ? `前回 LAP ${prev.index}` : `Prev LAP ${prev.index}`}: {fmtDuration(prev.elapsedMs)} / {fmtInt(prev.avgPower)}W
            {prev.normalizedPower != null ? ` (NP ${fmtInt(prev.normalizedPower)}W)` : ''}
            {prev.avgHeartRate != null ? ` · ${fmtInt(prev.avgHeartRate)}bpm` : ''}
          </div>
        )}
      </div>
    </WidgetShell>
  )
}
