import type { ExchangeProvider } from "./convert-currency-use-case.ts";
import { exchangeRateApiClient } from "./exchange-rate-api-client.ts";

export const exchangeRateAdapter = {
  async getRate(from: string, to: string): Promise<number> {
    const data = await exchangeRateApiClient.getRates(from);
    const rate = data.rates[to];
    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error(`No valid exchange rate for ${from} to ${to}`);
    }
    return rate;
  },
} satisfies ExchangeProvider;
