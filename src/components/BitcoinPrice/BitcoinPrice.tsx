import { useBitcoinPrice } from '../../hooks/useBitcoinPrice'
import type { BitcoinPriceProps } from './BitcoinPrice.types'

export function BitcoinPrice({ refreshInterval, className, style, children }: BitcoinPriceProps) {
  const { data, loading, error } = useBitcoinPrice(refreshInterval)

  if (children) {
    return <>{children(data, loading, error)}</>
  }

  return (
    <div className={className} style={style}>
      {loading && <span>Loading…</span>}
      {error && <span>Error: {error.message}</span>}
      {data && (
        <span>
          ₿ ${data.usd.toLocaleString()}
          {data.usd24hChange !== null && (
            <small> ({data.usd24hChange > 0 ? '+' : ''}{data.usd24hChange.toFixed(2)}%)</small>
          )}
        </span>
      )}
    </div>
  )
}
