import type React from 'react'

export type WidgetTheme = 'minimal' | 'classic' | 'tech-dark' | 'tech-light' | 'terminal'

export interface WidgetStyleSlots {
  container?: React.CSSProperties
  label?: React.CSSProperties
  valueRow?: React.CSSProperties
  digit?: React.CSSProperties
  unit?: React.CSSProperties
  change?: React.CSSProperties
  meta?: React.CSSProperties
}
