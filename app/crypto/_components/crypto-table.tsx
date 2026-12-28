"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { Coin } from "../_validations/schema";

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

export default function CryptoTable({ coins }: { coins: Coin[] }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const coinsPerPage = 20;

  // Search coins
  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  // Calculate total pages
  const totalPages = Math.ceil(filteredCoins.length / coinsPerPage);

  // Get only 20 coins for the current page
  const displayedCoins = filteredCoins.slice(
    (page - 1) * coinsPerPage,
    page * coinsPerPage
  );

  return (
    <div className="space-y-5">
      {/* Search */}
      <Input
        placeholder="Search cryptocurrencies..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        className="max-w-sm"
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Currency</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Market Cap</TableHead>
              <TableHead>Last 7 Days</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {displayedCoins.map((coin) => (
              <TableRow key={coin.id}>
                <TableCell>{coin.market_cap_rank ?? "N/A"}</TableCell>

                <TableCell>
                  {coin.name}
                  <span className="ml-2 text-muted-foreground uppercase">
                    {coin.symbol}
                  </span>
                </TableCell>

                <TableCell>
                  {coin.current_price !== null
                    ? `$${coin.current_price.toLocaleString("en-US")}`
                    : "N/A"}
                </TableCell>

                <TableCell>
                  {coin.market_cap !== null
                    ? `$${coin.market_cap.toLocaleString("en-US")}`
                    : "N/A"}
                </TableCell>

                <TableCell>
                  {coin.price_change_percentage_7d_in_currency !== null ? (
                    <span
                      className={
                        coin.price_change_percentage_7d_in_currency >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {coin.price_change_percentage_7d_in_currency > 0
                        ? "+"
                        : ""}
                      {coin.price_change_percentage_7d_in_currency.toFixed(2)}%
                    </span>
                  ) : (
                    "N/A"
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {displayedCoins.length === 0 && (
          <p className="py-6 text-center text-muted-foreground">
            No cryptocurrencies found.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>

          <span className="text-sm">
            Page {page} of {totalPages}
          </span>

          <Button
            variant="outline"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
