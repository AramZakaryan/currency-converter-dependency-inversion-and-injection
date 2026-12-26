import { convertCurrencyView } from "./convert-currency-view.ts";
import { convertCurrencyUseCase } from "./convert-currency-use-case.ts";
import { frankfurterAdapter } from "./frankfurter-exchange-provider.ts";
import { exchangeRateAdapter } from "./exchange-rate-exchange-provider.ts";

export const compositionRoot = {
  compose() {
    convertCurrencyView._convertPortSlot = convertCurrencyUseCase;
    // convertCurrencyUseCase._ratePortSlot = frankfurterAdapter;
    convertCurrencyUseCase._ratePortSlot = exchangeRateAdapter;
  },
};
