import type React from 'react'
import type { WidgetTheme, WidgetStyleSlots } from '../../types/theme'

export interface BlockHeightData {
  height: number
  timestamp: number
}

export interface BlockHeightProps {
  refreshInterval?: number
  theme?: WidgetTheme
  styleOverrides?: WidgetStyleSlots
  className?: string
  style?: React.CSSProperties
  children?: (data: BlockHeightData | null, loading: boolean, error: Error | null) => React.ReactNode
}
