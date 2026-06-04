import type { WidgetTheme, WidgetStyleSlots } from '../types/theme'
import { minimal } from './minimal'
import { classic } from './classic'
import { techDark } from './tech-dark'
import { techLight } from './tech-light'
import { terminal } from './terminal'
import type React from 'react'

export { minimal, classic, techDark, techLight, terminal }
export type { WidgetTheme, WidgetStyleSlots }

const themeMap: Record<WidgetTheme, WidgetStyleSlots> = {
  minimal,
  classic,
  'tech-dark': techDark,
  'tech-light': techLight,
  terminal,
}

export function resolveStyles(
  theme: WidgetTheme = 'minimal',
  overrides?: WidgetStyleSlots,
  containerStyle?: React.CSSProperties
): WidgetStyleSlots {
  const base = themeMap[theme] ?? minimal
  const merged: WidgetStyleSlots = {
    container: { ...base.container, ...overrides?.container, ...containerStyle },
    label: { ...base.label, ...overrides?.label },
    valueRow: { ...base.valueRow, ...overrides?.valueRow },
    digit: { ...base.digit, ...overrides?.digit },
    unit: { ...base.unit, ...overrides?.unit },
    change: { ...base.change, ...overrides?.change },
    meta: { ...base.meta, ...overrides?.meta },
  }
  return merged
}
