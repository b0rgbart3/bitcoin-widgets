import type React from 'react'
import type { WidgetTheme, WidgetStyleSlots } from '../../types/theme'

export interface BitcoinPriceData {
  usd: number
  usd24hChange: number | null
  timestamp: number
}

export interface BitcoinPriceProps {
  refreshInterval?: number
  theme?: WidgetTheme
  styleOverrides?: WidgetStyleSlots
  className?: string
  style?: React.CSSProperties
  children?: (data: BitcoinPriceData | null, loading: boolean, error: Error | null) => React.ReactNode
}
