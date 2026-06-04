import type React from 'react'
import type { WidgetTheme, WidgetStyleSlots } from '../../types/theme'

export interface HalvingCountdownData {
  blocksUntilHalving: number
  nextHalvingHeight: number
  halvingsCount: number
  estimatedTimestamp: number | null
  timestamp: number
}

export interface HalvingCountdownProps {
  refreshInterval?: number
  theme?: WidgetTheme
  styleOverrides?: WidgetStyleSlots
  className?: string
  style?: React.CSSProperties
  children?: (data: HalvingCountdownData | null, loading: boolean, error: Error | null) => React.ReactNode
}
