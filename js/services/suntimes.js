/* ============================================================
   services/suntimes.js — api.sunrise-sunset.org (no key needed)
   ============================================================ */

class SunService {
  static BASE = "https://api.sunrise-sunset.org/json";

  /**
   * @param utcOffsetSeconds  optional offset (from WeatherService) so we
   *                          can present local time instead of raw UTC.
   */
  static async getTimes(lat, lon, date, utcOffsetSeconds = 0) {
    const dateStr = date || new Date().toISOString().slice(0, 10);
    const url = `${SunService.BASE}?lat=${lat}&lng=${lon}&date=${dateStr}&formatted=0`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Sun times request failed (${res.status})`);
    const data = await res.json();
    if (data.status !== "OK") throw new Error("Sun times API returned an error");

    const toLocal = (utcIso) => new Date(new Date(utcIso).getTime() + utcOffsetSeconds * 1000);

    return {
      sunrise: toLocal(data.results.sunrise),
      sunset: toLocal(data.results.sunset),
      solarNoon: toLocal(data.results.solar_noon),
      dayLength: data.results.day_length, // seconds
    };
  }
}
