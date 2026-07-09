/* ============================================================
   services/currency.js — open.er-api.com (free, no key needed)
   ============================================================ */

class CurrencyService {
  static BASE = "https://open.er-api.com/v6/latest";
  static _cache = new Map();

  /** Returns { base, rates: { USD: 1, EUR: 0.92, ... }, updated } */
  static async getRates(base = "USD") {
    if (CurrencyService._cache.has(base)) return CurrencyService._cache.get(base);
    const res = await fetch(`${CurrencyService.BASE}/${base}`);
    if (!res.ok) throw new Error(`Currency request failed (${res.status})`);
    const data = await res.json();
    if (data.result !== "success") throw new Error("Currency API returned an error");
    const out = { base: data.base_code, rates: data.rates, updated: data.time_last_update_utc };
    CurrencyService._cache.set(base, out);
    return out;
  }

  static async convert(amount, from, to) {
    const { rates } = await CurrencyService.getRates(from);
    const rate = rates[to];
    if (!rate) throw new Error(`No rate available for ${to}`);
    return { result: amount * rate, rate };
  }
}
