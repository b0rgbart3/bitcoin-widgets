import type React from 'react'

export interface HalvingCountdownData {
  blocksUntilHalving: number
  nextHalvingHeight: number
  halvingsCount: number
  estimatedTimestamp: number | null
  timestamp: number
}

export interface HalvingCountdownProps {
  refreshInterval?: number
  className?: string
  style?: React.CSSProperties
  children?: (data: HalvingCountdownData | null, loading: boolean, error: Error | null) => React.ReactNode
}
