import { convertCurrencyUseCase } from "./convert-currency-use-case.ts";

export const convertCurrencyView = {
  async render(amount: number, from: string, to: string): Promise<void> {
    const result = await convertCurrencyUseCase.execute(amount, from, to);
    console.log(`${amount} ${from} = ${result} ${to}`);
  },
};

convertCurrencyView.render(100, "EUR", "USD");
