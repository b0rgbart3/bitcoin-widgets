export const BLOCKCHAIN_INFO_TICKER = 'https://blockchain.info/ticker'

export interface BlockchainTickerResponse {
  USD: { last: number; buy: number; sell: number; symbol: string }
  [currency: string]: { last: number; buy: number; sell: number; symbol: string }
}

export async function fetchBitcoinPrice(signal?: AbortSignal): Promise<BlockchainTickerResponse> {
  const res = await fetch(BLOCKCHAIN_INFO_TICKER, { signal })
  if (!res.ok) throw new Error(`blockchain.info ticker failed: ${res.status}`)
  return res.json() as Promise<BlockchainTickerResponse>
}
