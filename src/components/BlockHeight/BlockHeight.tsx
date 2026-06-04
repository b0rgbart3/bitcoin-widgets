import { resolveStyles } from '../../themes'
import { useBlockHeight } from '../../hooks/useBlockHeight'
import type { BlockHeightProps } from './BlockHeight.types'

export function BlockHeight({ refreshInterval, theme = 'minimal', styleOverrides, className, style, children }: BlockHeightProps) {
  const { data, loading, error } = useBlockHeight(refreshInterval)

  if (children) {
    return <>{children(data, loading, error)}</>
  }

  const s = resolveStyles(theme, styleOverrides, style)
  const digits = data ? data.height.toLocaleString().split('') : []

  return (
    <div style={s.container} className={className}>
      <span style={s.label}>Block Height</span>
      <div style={s.valueRow}>
        <span style={s.unit}>#</span>
        {loading && <span style={s.digit}>…</span>}
        {error && <span style={{ ...s.digit, fontSize: 12 }}>Err</span>}
        {data && digits.map((d, i) => (
          <span key={i} style={d === ',' ? { ...s.digit, background: 'transparent', border: 'none', width: 'auto', padding: '0 1px' } : s.digit}>
            {d}
          </span>
        ))}
      </div>
    </div>
  )
}
