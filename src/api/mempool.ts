export const MEMPOOL_BASE = 'https://mempool.space/api'

export interface MempoolHalvingResponse {
  halvingHeight: number
  subsidy: number
  halvingsCount: number
  nextHalvingHeight: number
  nextHalvingAt: number | null
  blocksUntilHalving: number
}

export async function fetchBlockHeight(signal?: AbortSignal): Promise<number> {
  const res = await fetch(`${MEMPOOL_BASE}/blocks/tip/height`, { signal })
  if (!res.ok) throw new Error(`mempool.space block height failed: ${res.status}`)
  return res.json() as Promise<number>
}

const HALVING_INTERVAL = 210_000
const AVG_BLOCK_MS = 10 * 60 * 1_000

export async function fetchHalvingInfo(signal?: AbortSignal): Promise<MempoolHalvingResponse> {
  const height = await fetchBlockHeight(signal)
  const halvingsCount = Math.floor(height / HALVING_INTERVAL)
  const nextHalvingHeight = (halvingsCount + 1) * HALVING_INTERVAL
  const blocksUntilHalving = nextHalvingHeight - height
  return {
    halvingHeight: halvingsCount * HALVING_INTERVAL,
    subsidy: 50_0000_0000 >> halvingsCount,
    halvingsCount,
    nextHalvingHeight,
    nextHalvingAt: Date.now() + blocksUntilHalving * AVG_BLOCK_MS,
    blocksUntilHalving,
  }
}
