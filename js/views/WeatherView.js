/* ============================================================
   views/WeatherView.js
   ============================================================ */

class WeatherView extends BaseView {
  async render() {
    const head = this.banner({
      colorClass: "banner-blue",
      icon: "fa-cloud-sun",
      title: "Weather Forecast",
      desc: "Check 7-day weather forecasts for cities around the world",
    });

    if (!appState.hasSelection()) return head + this.noCountrySelected("Select a country and city from the dashboard to see the weather forecast");
    if (!appState.city) return head + this.noCitySelected("Select a country and city from the dashboard to see the weather forecast");

    try {
      const w = await WeatherService.getForecast(appState.city.lat, appState.city.lon);
      // Cache the utc offset globally so SunTimesView can reuse it without another lookup
      appState.utcOffsetSeconds = w.utcOffsetSeconds;

      const [curIcon, curLabel] = Utils.weatherIcon(w.current.code);

      const days = w.daily
        .map((d, i) => {
          const [icon] = Utils.weatherIcon(d.code);
          const label = i === 0 ? "Today" : new Date(d.date).toLocaleDateString("en-US", { weekday: "short" });
          return `
            <div class="forecast-day">
              <div class="fd-name">${label}</div>
              <div class="fd-icon"><i class="fa-solid ${icon}" style="color:var(--sky-600)"></i></div>
              <div class="fd-hi">${d.max}°</div>
              <div class="fd-lo">${d.min}°</div>
            </div>`;
        })
        .join("");

      return `
        ${head}
        <div class="card panel">
          <div class="section-title"><i class="fa-solid fa-location-dot" style="color:var(--sky-600)"></i> ${appState.city.name}, ${appState.country.name}</div>
          <div class="weather-current">
            <div class="weather-icon-big"><i class="fa-solid ${curIcon}" style="color:var(--sky-600)"></i></div>
            <div>
              <div class="weather-temp">${w.current.temp}°C</div>
              <div class="weather-desc">${curLabel}</div>
            </div>
            <div class="weather-stats-row">
              <div class="ws-item"><i class="fa-solid fa-droplet"></i> Humidity<br/><b>${w.current.humidity}%</b></div>
              <div class="ws-item"><i class="fa-solid fa-wind"></i> Wind<br/><b>${w.current.wind} km/h</b></div>
            </div>
          </div>
        </div>
        <div class="card panel">
          <div class="section-title"><i class="fa-solid fa-calendar-week" style="color:var(--sky-600)"></i> 7-Day Forecast</div>
          <div class="forecast-grid">${days}</div>
        </div>`;
    } catch (e) {
      return head + this.errorState(`Couldn't load the weather forecast for ${appState.city.name}.`);
    }
  }
}
