import { convertCurrencyView } from "./convert-currency-view.ts";
import { convertCurrencyUseCase } from "./convert-currency-use-case.ts";
import { frankfurterApiClient } from "./frankfurter-api-client.ts";

export const compositionRoot = {
  compose() {
    convertCurrencyView._convertPortSlot = convertCurrencyUseCase;
    convertCurrencyUseCase._ratePortSlot = frankfurterApiClient;
  },
};
