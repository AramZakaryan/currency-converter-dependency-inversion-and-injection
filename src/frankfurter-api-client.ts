export const frankfurterApiClient = {
  baseUrl: "https://api.frankfurter.dev/v2",

  async getRate(from: string, to: string): Promise<number> {
    const response = await fetch(`${this.baseUrl}/rate/${from}/${to}`);
    const data = await response.json();
    return data.rate;
  },
};
