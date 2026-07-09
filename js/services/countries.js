/* ============================================================
   services/countries.js
   Wraps: Nager.Date (countries, holidays, long weekends)
          REST Countries (capital, region, population, latlng)
          FlagCDN (flag images)
   ============================================================ */

class CountriesService {
  static NAGER_BASE = "https://date.nager.at/api/v3";
  static REST_COUNTRIES_BASE = "https://restcountries.com/v3.1";

  static _cache = new Map();

  static async _getJSON(url) {
    if (CountriesService._cache.has(url)) return CountriesService._cache.get(url);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Request failed (${res.status}): ${url}`);
    const data = await res.json();
    CountriesService._cache.set(url, data);
    return data;
  }

  /** List of 90+ countries: [{ countryCode, name }] */
  static async getAvailableCountries() {
    const list = await CountriesService._getJSON(`${CountriesService.NAGER_BASE}/AvailableCountries`);
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }

  /** Cities for a given country code — from our local dataset, falling back to the capital */
  static async getCities(countryCode) {
    const local = MAJOR_CITIES[countryCode];
    if (local && local.length) return local.map((c) => ({ ...c, isCapital: false }));

    try {
      const details = await CountriesService.getCountryDetails(countryCode);
      if (details?.capital?.length && details?.capitalInfo?.latlng) {
        return [
          {
            name: details.capital[0],
            lat: details.capitalInfo.latlng[0],
            lon: details.capitalInfo.latlng[1],
            isCapital: true,
          },
        ];
      }
    } catch (e) {
      console.warn("CountriesService.getCities fallback failed", e);
    }
    return [];
  }

  /** Rich details for one country from REST Countries */
  static async getCountryDetails(countryCode) {
    const data = await CountriesService._getJSON(`${CountriesService.REST_COUNTRIES_BASE}/alpha/${countryCode}`);
    return Array.isArray(data) ? data[0] : data;
  }

  static flagUrl(countryCode, size = "w80") {
    return `https://flagcdn.com/${size}/${countryCode.toLowerCase()}.png`;
  }

  static async getPublicHolidays(year, countryCode) {
    return CountriesService._getJSON(`${CountriesService.NAGER_BASE}/PublicHolidays/${year}/${countryCode}`);
  }

  static async getLongWeekends(year, countryCode) {
    try {
      return await CountriesService._getJSON(`${CountriesService.NAGER_BASE}/LongWeekend/${year}/${countryCode}`);
    } catch (e) {
      // Nager returns 204/empty for some country/year combos — treat as "none"
      return [];
    }
  }
}
