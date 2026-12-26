import { frankfurterApiClient } from "./frankfurter-api-client.ts";

export const convertCurrencyUseCase = {
  async execute(amount: number, from: string, to: string): Promise<number> {
    const rate = await frankfurterApiClient.getRate(from, to);
    return amount * rate;
  },
};
