import { z } from "zod";

export const CoinSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  symbol: z.string().min(1),

  current_price: z.number().nonnegative(),

  market_cap: z.number().nonnegative(),

  market_cap_rank: z.number().int().positive().nullable(),

  price_change_percentage_7d_in_currency: z.number().nullable(),
});

export const CoinsSchema = z.array(CoinSchema);

export type Coin = z.infer<typeof CoinSchema>;
