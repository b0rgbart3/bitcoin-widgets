import { useEffect, useState } from 'react'
import { fetchBlockHeight } from '../api/mempool'
import type { BlockHeightData } from '../components/BlockHeight/BlockHeight.types'
import type { FetchState } from '../types/api'

export function useBlockHeight(refreshInterval = 30_000): FetchState<BlockHeightData> {
  const [state, setState] = useState<FetchState<BlockHeightData>>({
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState(prev => ({ ...prev, loading: true, error: null }))
      try {
        const height = await fetchBlockHeight(controller.signal)
        setState({
          data: { height, timestamp: Date.now() },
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
