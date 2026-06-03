import { useEffect, useState } from 'react'
import { fetchHalvingInfo } from '../api/mempool'
import type { HalvingCountdownData } from '../components/HalvingCountdown/HalvingCountdown.types'
import type { FetchState } from '../types/api'

export function useHalvingData(refreshInterval = 60_000): FetchState<HalvingCountdownData> {
  const [state, setState] = useState<FetchState<HalvingCountdownData>>({
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState(prev => ({ ...prev, loading: true, error: null }))
      try {
        const halving = await fetchHalvingInfo(controller.signal)
        setState({
          data: {
            blocksUntilHalving: halving.blocksUntilHalving,
            nextHalvingHeight: halving.nextHalvingHeight,
            halvingsCount: halving.halvingsCount,
            estimatedTimestamp: halving.nextHalvingAt,
            timestamp: Date.now(),
          },
          loading: false,
          error: null,
        })
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setState({ data: null, loading: false, error: err as Error })
      }
    }

    void load()
    const id = setInterval(() => { void load() }, refreshInterval)

    return () => {
      controller.abort()
      clearInterval(id)
    }
  }, [refreshInterval])

  return state
}
