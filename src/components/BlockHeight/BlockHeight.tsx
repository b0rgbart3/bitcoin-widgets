import { useBlockHeight } from '../../hooks/useBlockHeight'
import type { BlockHeightProps } from './BlockHeight.types'

export function BlockHeight({ refreshInterval, className, style, children }: BlockHeightProps) {
  const { data, loading, error } = useBlockHeight(refreshInterval)

  if (children) {
    return <>{children(data, loading, error)}</>
  }

  return (
    <div className={className} style={style}>
      {loading && <span>Loading…</span>}
      {error && <span>Error: {error.message}</span>}
      {data && <span>Block #{data.height.toLocaleString()}</span>}
    </div>
  )
}
