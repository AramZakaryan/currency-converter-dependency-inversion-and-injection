interface AyrtechRateResponse {
  result: "success";
  base_code: string;
  rates: Record<string, number>;
}

export const ayrtechApiClient = {
  baseUrl: "https://open.er-api.com/v6",

  async getRates(from: string): Promise<AyrtechRateResponse> {
    const response = await fetch(`${this.baseUrl}/latest/${encodeURIComponent(from)}`);
    if (!response.ok) {
      throw new Error(`ExchangeRate-API returned HTTP ${response.status}`);
    }

    const data = await response.json();
    if (data.result !== "success" || !data.rates) {
      throw new Error(`ExchangeRate-API could not load rates for ${from}`);
    }
    return data;
  },
};
