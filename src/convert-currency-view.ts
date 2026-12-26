export const convertCurrencyView = {
  _convertPortSlot: null as null | ConvertCurrency,

  async render(amount: number, from: string, to: string): Promise<void> {
    const result = await this._convertPortSlot!.execute(amount, from, to);
    console.log(`${amount} ${from} = ${result} ${to} dddd`);
  },
};

export interface ConvertCurrency {
  execute: (amount: number, from: string, to: string) => Promise<number>;
}
