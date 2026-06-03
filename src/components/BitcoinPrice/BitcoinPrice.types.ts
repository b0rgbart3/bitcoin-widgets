import type React from 'react'

export interface BitcoinPriceData {
  usd: number
  usd24hChange: number | null
  timestamp: number
}

export interface BitcoinPriceProps {
  refreshInterval?: number
  className?: string
  style?: React.CSSProperties
  children?: (data: BitcoinPriceData | null, loading: boolean, error: Error | null) => React.ReactNode
}
