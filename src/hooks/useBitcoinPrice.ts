import { useEffect, useState } from 'react'
import { fetchBitcoinPrice } from '../api/blockchain'
import type { BitcoinPriceData } from '../components/BitcoinPrice/BitcoinPrice.types'
import type { FetchState } from '../types/api'

export function useBitcoinPrice(refreshInterval = 30_000): FetchState<BitcoinPriceData> {
  const [state, setState] = useState<FetchState<BitcoinPriceData>>({
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState(prev => ({ ...prev, loading: true, error: null }))
      try {
        const ticker = await fetchBitcoinPrice(controller.signal)
        setState({
          data: {
            usd: ticker.USD.last,
            usd24hChange: null,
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
