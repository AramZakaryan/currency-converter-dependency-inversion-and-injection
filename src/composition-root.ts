import { convertCurrencyView } from "./convert-currency-view.ts";
import { convertCurrencyUseCase } from "./convert-currency-use-case.ts";
import { frankfurterExchangeProvider } from "./frankfurter-exchange-provider.ts";
import { ayrtechExchangeProvider } from "./ayrtech-exchange-provider.ts";

export const compositionRoot = {
  compose() {
    convertCurrencyView._convertPortSlot = convertCurrencyUseCase;
    // convertCurrencyUseCase._ratePortSlot = frankfurterExchangeProvider;
    convertCurrencyUseCase._ratePortSlot = ayrtechExchangeProvider;
  },
};
