import { useHalvingData } from '../../hooks/useHalvingData'
import type { HalvingCountdownProps } from './HalvingCountdown.types'

export function HalvingCountdown({ refreshInterval, className, style, children }: HalvingCountdownProps) {
  const { data, loading, error } = useHalvingData(refreshInterval)

  if (children) {
    return <>{children(data, loading, error)}</>
  }

  const estimatedDate = data?.estimatedTimestamp
    ? new Date(data.estimatedTimestamp).toLocaleDateString()
    : null

  return (
    <div className={className} style={style}>
      {loading && <span>Loading…</span>}
      {error && <span>Error: {error.message}</span>}
      {data && (
        <span>
          {data.blocksUntilHalving.toLocaleString()} blocks until halving
          {estimatedDate && <small> (~{estimatedDate})</small>}
        </span>
      )}
    </div>
  )
}
