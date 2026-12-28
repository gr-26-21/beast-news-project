import "server-only";

import { CoinsSchema, type Coin } from "../_validations/schema";

export async function getTopCoins(): Promise<Coin[]> {
  const url = new URL("https://api.coingecko.com/api/v3/coins/markets");

  url.searchParams.set("vs_currency", "usd");
  url.searchParams.set("order", "market_cap_desc");
  url.searchParams.set("per_page", "100");
  url.searchParams.set("page", "1");
  url.searchParams.set("sparkline", "false");
  url.searchParams.set("price_change_percentage", "7d");

  const response = await fetch(url.toString(), {
    next: {
      revalidate: 300,
    },
  });

  if (!response.ok) {
    throw new Error(`CoinGecko API error: ${response.status}`);
  }

  const data: unknown = await response.json();

  const validatedData = CoinsSchema.safeParse(data);

  if (!validatedData.success) {
    console.error("CoinGecko validation error:", validatedData.error);

    throw new Error("Invalid cryptocurrency data");
  }

  return validatedData.data;
}
