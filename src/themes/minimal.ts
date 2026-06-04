import type { WidgetStyleSlots } from '../types/theme'

export const minimal: WidgetStyleSlots = {
  container: {
    display: 'inline-block',
    fontFamily: 'monospace',
    fontSize: 14,
    color: 'inherit',
  },
  label: {
    display: 'block',
    fontSize: 11,
    color: '#888',
    marginBottom: 2,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  valueRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 1,
  },
  digit: {
    display: 'inline-block',
  },
  unit: {
    display: 'inline-block',
    marginRight: 2,
    opacity: 0.6,
  },
  change: {
    display: 'inline-block',
    fontSize: 11,
    marginLeft: 6,
    opacity: 0.7,
  },
  meta: {
    display: 'block',
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
}
