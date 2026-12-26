export const convertCurrencyUseCase = {
  _ratePortSlot: null as null | ExchangeProvider,

  async execute(amount: number, from: string, to: string): Promise<number> {
    const rate = await this._ratePortSlot!.getRate(from, to);
    return amount * rate;
  },
};

export interface ExchangeProvider {
  getRate: (from: string, to: string) => Promise<number>;
}
