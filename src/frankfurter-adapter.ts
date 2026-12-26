import type { RatePort } from "./convert-currency-use-case.ts";
import { frankfurterApiClient } from "./frankfurter-api-client.ts";

export const frankfurterAdapter = {
  async getRate(from: string, to: string): Promise<number> {
    const data = await frankfurterApiClient.getRateFromFrankfurter(from, to);
    return data?.rate;
  },
} satisfies RatePort;
