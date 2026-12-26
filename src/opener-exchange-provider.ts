import type { ExchangeProvider } from "./convert-currency-use-case.ts";
import { openerApiClient } from "./opener-api-client.ts";

export const openerExchangeProvider = {
  async getRate(from: string, to: string): Promise<number> {
    const data = await openerApiClient.getRates(from);
    const rate = data.rates[to];
    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error(`No valid exchange rate for ${from} to ${to}`);
    }
    return rate;
  },
} satisfies ExchangeProvider;
