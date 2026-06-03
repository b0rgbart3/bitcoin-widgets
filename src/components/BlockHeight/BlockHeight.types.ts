import type React from 'react'

export interface BlockHeightData {
  height: number
  timestamp: number
}

export interface BlockHeightProps {
  refreshInterval?: number
  className?: string
  style?: React.CSSProperties
  children?: (data: BlockHeightData | null, loading: boolean, error: Error | null) => React.ReactNode
}
