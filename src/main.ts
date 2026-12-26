import { compositionRoot } from "./composition-root.ts";
import { convertCurrencyView } from "./convert-currency-view.ts";

compositionRoot.compose();

convertCurrencyView.render(100, "EUR", "USD");
