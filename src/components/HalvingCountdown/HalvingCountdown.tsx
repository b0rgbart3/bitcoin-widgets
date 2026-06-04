import { resolveStyles } from '../../themes'
import { useHalvingData } from '../../hooks/useHalvingData'
import type { HalvingCountdownProps } from './HalvingCountdown.types'

export function HalvingCountdown({ refreshInterval, theme = 'minimal', styleOverrides, className, style, children }: HalvingCountdownProps) {
  const { data, loading, error } = useHalvingData(refreshInterval)

  if (children) {
    return <>{children(data, loading, error)}</>
  }

  const s = resolveStyles(theme, styleOverrides, style)
  const digits = data ? data.blocksUntilHalving.toLocaleString().split('') : []
  const estimatedDate = data?.estimatedTimestamp
    ? new Date(data.estimatedTimestamp).toLocaleDateString()
    : null

  return (
    <div style={s.container} className={className}>
      <span style={s.label}>Blocks Until Halving</span>
      <div style={s.valueRow}>
        <span style={s.unit}>⋈</span>
        {loading && <span style={s.digit}>…</span>}
        {error && <span style={{ ...s.digit, fontSize: 12 }}>Err</span>}
        {data && digits.map((d, i) => (
          <span key={i} style={d === ',' ? { ...s.digit, background: 'transparent', border: 'none', width: 'auto', padding: '0 1px' } : s.digit}>
            {d}
          </span>
        ))}
      </div>
      {estimatedDate && (
        <span style={s.meta}>~{estimatedDate}</span>
      )}
    </div>
  )
}
