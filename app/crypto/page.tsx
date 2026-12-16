import { TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getTopCoins } from "./_lib/coingecko";
import CryptoTable from "./_components/crypto-table";

export default async function CryptoPrices() {
  const coins = await getTopCoins();

  // Sort coins by 7-day price change
  const sortedCoins = [...coins]
    .filter((coin) => coin.price_change_percentage_7d_in_currency !== null)
    .sort(
      (a, b) =>
        b.price_change_percentage_7d_in_currency! -
        a.price_change_percentage_7d_in_currency!
    );

  const topGainer = sortedCoins[0];
  const topLoser = sortedCoins[sortedCoins.length - 1];

  const bitcoin = coins.find((coin) => coin.id === "bitcoin");

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Title */}
      <h1 className="text-4xl font-bold">Cryptocurrency Prices</h1>

      {/* Bitcoin */}
      <div className="space-y-2 rounded-2xl border-2 p-5">
        <h2 className="text-xl font-semibold">Bitcoin (Current Price)</h2>

        <p className="text-2xl font-bold">
          {bitcoin?.current_price != null
            ? `$${bitcoin.current_price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`
            : "N/A"}
        </p>
      </div>

      <div className="space-y-4">
        {/* Top Gainer and Loser */}
        <div className="flex flex-col gap-4 sm:flex-row">
          {/* Top Gainer */}
          <div className="flex-1 space-y-2 rounded-2xl border-2 p-5">
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              Top Gainer (7 Days)
              <Badge className="bg-green-600">
                <TrendingUp size={20} />
              </Badge>
            </h2>

            <p>{topGainer?.name ?? "N/A"}</p>

            <p className="text-green-600">
              {topGainer
                ? `${topGainer.price_change_percentage_7d_in_currency?.toFixed(2)}%`
                : "N/A"}
            </p>
          </div>

          {/* Top Loser */}
          <div className="flex-1 space-y-2 rounded-2xl border-2 p-5">
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              Top Loser (7 Days)
              <Badge className="bg-red-600">
                <TrendingDown size={20} />
              </Badge>
            </h2>

            <p>{topLoser?.name ?? "N/A"}</p>

            <p className="text-red-600">
              {topLoser
                ? `${topLoser.price_change_percentage_7d_in_currency?.toFixed(2)}%`
                : "N/A"}
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-2xl border-2 p-5">
          <CryptoTable coins={coins} />
        </div>
      </div>
    </div>
  );
}
