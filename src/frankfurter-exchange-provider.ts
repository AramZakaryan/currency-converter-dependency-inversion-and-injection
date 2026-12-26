import type { ExchangeProvider } from "./convert-currency-use-case.ts";
import { frankfurterApiClient } from "./frankfurter-api-client.ts";

export const frankfurterExchangeProvider = {
  async getRate(from: string, to: string): Promise<number> {
    const data = await frankfurterApiClient.getFrankfurterRate(from, to);
    return data.rate;
  },
} satisfies ExchangeProvider;
