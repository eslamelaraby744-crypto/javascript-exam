/* ============================================================
   services/weather.js — Open-Meteo (no API key required)
   ============================================================ */

class WeatherService {
  static BASE = "https://api.open-meteo.com/v1/forecast";

  /**
   * Returns current conditions + a 7 day forecast, plus the raw
   * utc_offset_seconds so SunTimesService can convert UTC → local
   * without a second timezone lookup.
   */
  static async getForecast(lat, lon) {
    const url = `${WeatherService.BASE}?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset` +
      `&timezone=auto&forecast_days=7`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather request failed (${res.status})`);
    const data = await res.json();

    return {
      timezone: data.timezone,
      utcOffsetSeconds: data.utc_offset_seconds,
      current: {
        temp: Math.round(data.current.temperature_2m),
        humidity: data.current.relative_humidity_2m,
        wind: Math.round(data.current.wind_speed_10m),
        code: data.current.weather_code,
      },
      daily: data.daily.time.map((date, i) => ({
        date,
        max: Math.round(data.daily.temperature_2m_max[i]),
        min: Math.round(data.daily.temperature_2m_min[i]),
        code: data.daily.weather_code[i],
        sunrise: data.daily.sunrise[i],
        sunset: data.daily.sunset[i],
      })),
    };
  }
}
