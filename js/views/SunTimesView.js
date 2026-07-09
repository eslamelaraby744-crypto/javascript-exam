/* ============================================================
   views/SunTimesView.js
   ============================================================ */

class SunTimesView extends BaseView {
  async render() {
    const head = this.banner({
      colorClass: "banner-amber",
      icon: "fa-sun",
      title: "Sunrise & Sunset Times",
      desc: "Plan your activities around golden hour - perfect for photographers and early risers",
    });

    if (!appState.hasSelection()) return head + this.noCountrySelected("Select a country and city from the dashboard to see sunrise and sunset times");
    if (!appState.city) return head + this.noCitySelected("Select a country and city from the dashboard to see sunrise and sunset times");

    try {
      const offset = appState.utcOffsetSeconds ?? 0;
      const sun = await SunService.getTimes(appState.city.lat, appState.city.lon, null, offset);
      const hours = Math.floor(sun.dayLength / 3600);
      const mins = Math.round((sun.dayLength % 3600) / 60);

      return `
        ${head}
        <div class="card panel">
          <div class="section-title"><i class="fa-solid fa-location-dot" style="color:var(--amber-600)"></i> ${appState.city.name}, ${appState.country.name}</div>
          <div class="sun-visual">
            <div class="sv-item"><i class="fa-solid fa-sun-plant-wilt" style="color:var(--amber-500)"></i><div class="sv-time">${Utils.formatTime(sun.sunrise)}</div><div class="sv-label">Sunrise</div></div>
            <div class="sv-item"><i class="fa-solid fa-sun" style="color:var(--amber-600)"></i><div class="sv-time">${Utils.formatTime(sun.solarNoon)}</div><div class="sv-label">Solar Noon</div></div>
            <div class="sv-item"><i class="fa-solid fa-moon" style="color:var(--navy-700)"></i><div class="sv-time">${Utils.formatTime(sun.sunset)}</div><div class="sv-label">Sunset</div></div>
            <div class="sv-item"><i class="fa-solid fa-hourglass-half" style="color:var(--sky-600)"></i><div class="sv-time">${hours}h ${mins}m</div><div class="sv-label">Day Length</div></div>
          </div>
        </div>`;
    } catch (e) {
      return head + this.errorState(`Couldn't load sun times for ${appState.city.name}.`);
    }
  }
}
