/* ============================================================
   views/HolidaysView.js
   ============================================================ */

class HolidaysView extends BaseView {
  async render() {
    const head = this.banner({
      colorClass: "banner-green",
      icon: "fa-calendar-days",
      title: "Public Holidays Explorer",
      desc: "Browse public holidays for any country and plan your trips around them",
    });

    if (!appState.hasSelection()) {
      return head + this.noCountrySelected("Select a country from the dashboard to explore public holidays");
    }

    try {
      const holidays = await CountriesService.getPublicHolidays(appState.year, appState.country.code);
      if (!holidays.length) {
        return head + this.emptyState({
          icon: "fa-calendar-xmark",
          title: "No Holidays Found",
          desc: `No public holidays found for ${appState.country.name} in ${appState.year}.`,
        });
      }

      this._plansById = {};
      const cards = holidays
        .map((h) => {
          const plan = {
            id: Utils.uid(["holiday", appState.country.code, h.date, h.name]),
            type: "holiday",
            title: h.localName,
            subtitle: h.name !== h.localName ? h.name : "",
            date: h.date,
            meta: { country: appState.country.name },
          };
          this._plansById[plan.id] = plan;

          return `
            <div class="item-card">
              <div class="item-card-top">
                <span class="item-badge ${h.global ? "badge-global" : "badge-local"}">${h.global ? "National" : "Regional"}</span>
                ${this.saveButtonHtml(plan)}
              </div>
              <h4>${h.localName}</h4>
              ${h.name !== h.localName ? `<div class="item-sub">${h.name}</div>` : ""}
              <div class="item-date"><i class="fa-regular fa-calendar"></i> ${Utils.formatDate(h.date)}</div>
            </div>`;
        })
        .join("");

      return `${head}<div class="cards-grid">${cards}</div>`;
    } catch (e) {
      return head + this.errorState(`Couldn't load holidays for ${appState.country.name}.`);
    }
  }

  afterRender() {
    if (this._plansById) this.bindSaveButtons(document, this._plansById);
  }
}
