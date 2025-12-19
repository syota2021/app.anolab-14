import { unstable_cache } from "next/cache"

async function fetchExchangeRate(): Promise<number> {
  try {
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD", {
      next: { revalidate: 3600 }, // 1 hour revalidation
    })

    if (!res.ok) {
      return 150
    }

    const data = await res.json()
    return data.rates?.JPY || 150
  } catch (e) {
    return 150
  }
}

export const getUsdToJpyRate = unstable_cache(fetchExchangeRate, ["exchange-rate"], { revalidate: 3600 })

export function formatJpy(amount: number): string {
  const rounded = Math.round(amount / 10) * 10
  return `¥${rounded.toLocaleString()}`
}
