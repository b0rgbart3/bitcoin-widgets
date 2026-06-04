import { resolveStyles } from '../../themes'
import { useBitcoinPrice } from '../../hooks/useBitcoinPrice'
import type { BitcoinPriceProps } from './BitcoinPrice.types'

export function BitcoinPrice({ refreshInterval, theme = 'minimal', styleOverrides, className, style, children }: BitcoinPriceProps) {
  const { data, loading, error } = useBitcoinPrice(refreshInterval)

  if (children) {
    return <>{children(data, loading, error)}</>
  }

  const s = resolveStyles(theme, styleOverrides, style)
  const digits = data ? `$${data.usd.toLocaleString()}`.split('') : []
  const changePositive = data?.usd24hChange !== null && (data?.usd24hChange ?? 0) > 0
  const changeText = data?.usd24hChange !== null
    ? `${changePositive ? '+' : ''}${data?.usd24hChange?.toFixed(2)}%`
    : null

  return (
    <div style={s.container} className={className}>
      <span style={s.label}>Bitcoin Price</span>
      <div style={s.valueRow}>
        <span style={s.unit}>₿</span>
        {loading && <span style={s.digit}>…</span>}
        {error && <span style={{ ...s.digit, fontSize: 12 }}>Err</span>}
        {data && digits.map((d, i) => (
          <span key={i} style={/[,$.]/.test(d) ? { ...s.digit, background: 'transparent', border: 'none', width: 'auto', padding: '0 1px', fontSize: 'calc(1em * 0.6)' } : s.digit}>
            {d}
          </span>
        ))}
        {changeText && (
          <span style={{ ...s.change, color: changePositive ? '#22c55e' : '#ef4444' }}>
            {changeText}
          </span>
        )}
      </div>
    </div>
  )
}
