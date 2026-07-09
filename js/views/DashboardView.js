/* ============================================================
   views/DashboardView.js
   ============================================================ */

class DashboardView extends BaseView {
  constructor() {
    super();
    this.countries = [];
  }

  async render() {
    this.countries = await CountriesService.getAvailableCountries();

    const savedCount = PlansStore.getAll().length;
    let holidaysStatCount = "—";
    try {
      const refCode = appState.country?.code || "US";
      const holidays = await CountriesService.getPublicHolidays(appState.year, refCode);
      holidaysStatCount = holidays.length;
    } catch (e) {
      holidaysStatCount = "—";
    }

    const countryOptions = this.countries
      .map((c) => `<option value="${c.countryCode}" ${appState.country?.code === c.countryCode ? "selected" : ""}>${c.name}</option>`)
      .join("");

    const yearOptions = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() + i)
      .map((y) => `<option value="${y}" ${appState.year === y ? "selected" : ""}>${y}</option>`)
      .join("");

    return `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue"><i class="fa-solid fa-earth-americas"></i></div>
          <div><div class="stat-value">${this.countries.length}+</div><div class="stat-label">Countries Available</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green"><i class="fa-solid fa-calendar-check"></i></div>
          <div><div class="stat-value">${holidaysStatCount}</div><div class="stat-label">Holidays This Year</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon amber"><i class="fa-solid fa-star"></i></div>
          <div><div class="stat-value">500+</div><div class="stat-label">Events Worldwide</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon pink"><i class="fa-solid fa-heart"></i></div>
          <div><div class="stat-value" id="dash-saved-count">${savedCount}</div><div class="stat-label">Saved Plans</div></div>
        </div>
      </div>

      <div class="card panel">
        <div class="section-title"><i class="fa-solid fa-earth-americas" style="color:var(--blue-600)"></i> Select Your Destination</div>
        <p class="section-desc">Choose a country to explore holidays, events, weather, and more</p>

        <div class="field-grid">
          <div class="field">
            <label><i class="fa-solid fa-earth-americas"></i> Country</label>
            <select id="sel-country">
              <option value="">Select Country</option>
              ${countryOptions}
            </select>
          </div>
          <div class="field">
            <label><i class="fa-solid fa-city"></i> City (Optional)</label>
            <select id="sel-city" disabled>
              <option value="">Select City</option>
            </select>
          </div>
          <div class="field">
            <label><i class="fa-solid fa-calendar"></i> Year</label>
            <select id="sel-year">${yearOptions}</select>
          </div>
          <button class="btn btn-primary btn-lg" id="btn-explore"><i class="fa-solid fa-magnifying-glass"></i> Explore</button>
        </div>
      </div>

      <div class="card panel">
        <div class="section-title"><i class="fa-solid fa-flag" style="color:var(--blue-600)"></i> Country Information</div>
        <div id="country-info-box">${this._countryInfoPlaceholder()}</div>
      </div>
    `;
  }

  _countryInfoPlaceholder() {
    return `
      <div class="empty-state" style="padding:40px 20px;">
        <div class="empty-icon"><i class="fa-solid fa-earth-americas"></i></div>
        <p style="margin:0;">Select a country to view detailed information</p>
      </div>`;
  }

  afterRender() {
    const countrySel = Utils.qs("#sel-country");
    const citySel = Utils.qs("#sel-city");
    const yearSel = Utils.qs("#sel-year");
    const exploreBtn = Utils.qs("#btn-explore");

    countrySel.addEventListener("change", () => this._onCountryChange(countrySel, citySel));
    exploreBtn.addEventListener("click", () => this._onExplore(countrySel, citySel, yearSel));

    if (appState.country) {
      this._onCountryChange(countrySel, citySel, appState.city?.name).then(() => {
        this._renderCountryInfo(appState.country.code);
      });
    }
  }

  async _onCountryChange(countrySel, citySel, preselectCityName = null) {
    const code = countrySel.value;
    citySel.innerHTML = `<option value="">Select City</option>`;
    citySel.disabled = true;
    if (!code) return;

    citySel.innerHTML = `<option value="">Loading cities…</option>`;
    const cities = await CountriesService.getCities(code);
    citySel.innerHTML =
      `<option value="">${cities[0]?.isCapital ? "Capital (default)" : "Select City"}</option>` +
      cities.map((c) => `<option value="${c.name}" ${preselectCityName === c.name ? "selected" : ""}>${c.name}${c.isCapital ? " (Capital)" : ""}</option>`).join("");
    citySel.disabled = false;
    citySel.dataset.cities = JSON.stringify(cities);
  }

  async _onExplore(countrySel, citySel, yearSel) {
    const code = countrySel.value;
    if (!code) {
      Utils.toast("Please select a country first", "error");
      return;
    }
    const countryName = countrySel.options[countrySel.selectedIndex].text;
    const cities = citySel.dataset.cities ? JSON.parse(citySel.dataset.cities) : [];
    const cityObj = cities.find((c) => c.name === citySel.value) || cities[0] || null;

    appState.setSelection({
      country: { code, name: countryName },
      city: cityObj,
      year: Number(yearSel.value),
    });

    Utils.toast(`Now exploring ${countryName}${cityObj ? " · " + cityObj.name : ""}`, "success");
    await this._renderCountryInfo(code);
  }

  async _renderCountryInfo(code) {
    const box = Utils.qs("#country-info-box");
    box.innerHTML = this.loadingRow("Fetching country details…");
    try {
      const d = await CountriesService.getCountryDetails(code);
      const currency = d.currencies ? Object.values(d.currencies)[0] : null;
      const languages = d.languages ? Object.values(d.languages).join(", ") : "—";

      box.innerHTML = `
        <div class="country-info">
          <img class="country-flag-lg" src="${CountriesService.flagUrl(code, "w160")}" alt="${d.name.common} flag" />
          <div class="country-meta-grid">
            <div class="meta-item"><div class="meta-label">Country</div><div class="meta-value">${d.name.common}</div></div>
            <div class="meta-item"><div class="meta-label">Capital</div><div class="meta-value">${d.capital?.[0] || "—"}</div></div>
            <div class="meta-item"><div class="meta-label">Region</div><div class="meta-value">${d.region}${d.subregion ? " · " + d.subregion : ""}</div></div>
            <div class="meta-item"><div class="meta-label">Population</div><div class="meta-value">${d.population?.toLocaleString() || "—"}</div></div>
            <div class="meta-item"><div class="meta-label">Currency</div><div class="meta-value">${currency ? `${currency.name} (${currency.symbol || ""})` : "—"}</div></div>
            <div class="meta-item"><div class="meta-label">Languages</div><div class="meta-value">${languages}</div></div>
          </div>
        </div>`;
    } catch (e) {
      box.innerHTML = this.errorState("Country details are unavailable right now.");
    }
  }
}
