export const frankfurterApiClient = {
  baseUrl: "https://api.frankfurter.dev/v2",

  async getRateFromFrankfurter(from: string, to: string): Promise<number> {
    const response = await fetch(`${this.baseUrl}/rate/${from}/${to}`);
    return await response.json();
  },
};
