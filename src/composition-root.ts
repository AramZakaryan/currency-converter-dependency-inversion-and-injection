import { convertCurrencyView } from "./convert-currency-view.ts";
import { convertCurrencyUseCase } from "./convert-currency-use-case.ts";
import { frankfurterExchangeProvider } from "./frankfurter-exchange-provider.ts";
import { openerExchangeProvider } from "./opener-exchange-provider.ts";

export const compositionRoot = {
  compose() {
    convertCurrencyView._convertPortSlot = convertCurrencyUseCase;
    // convertCurrencyUseCase._ratePortSlot = frankfurterExchangeProvider;
    convertCurrencyUseCase._ratePortSlot = openerExchangeProvider;
  },
};
