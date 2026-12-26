interface FrankfurterRateResponse {
  date: string;
  base: string;
  quote: string;
  rate: number;
}

export const frankfurterApiClient = {
  baseUrl: "https://api.frankfurter.dev/v2",

  async getFrankfurterRate(
    from: string,
    to: string,
  ): Promise<FrankfurterRateResponse> {
    const response = await fetch(`${this.baseUrl}/rate/${from}/${to}`);
    return response.json();
  },
};
