/* ============================================================
   views/LongWeekendsView.js
   ============================================================ */

class LongWeekendsView extends BaseView {
  async render() {
    const head = this.banner({
      colorClass: "banner-amber",
      icon: "fa-umbrella-beach",
      title: "Long Weekend Finder",
      desc: "Find holidays near weekends - perfect for planning mini-trips!",
    });

    if (!appState.hasSelection()) {
      return head + this.noCountrySelected("Select a country from the dashboard to discover long weekend opportunities");
    }

    try {
      const weekends = await CountriesService.getLongWeekends(appState.year, appState.country.code);
      if (!weekends.length) {
        return head + this.emptyState({
          icon: "fa-umbrella-beach",
          title: "No Long Weekends Found",
          desc: `No long weekend opportunities found for ${appState.country.name} in ${appState.year}.`,
        });
      }

      this._plansById = {};
      const cards = weekends
        .map((w, i) => {
          const plan = {
            id: Utils.uid(["longweekend", appState.country.code, w.startDate, w.endDate]),
            type: "longWeekend",
            title: `${w.dayCount}-Day Long Weekend`,
            subtitle: w.needBridgeDay ? "Needs 1 bridge day off" : "No extra day off needed",
            date: w.startDate,
            meta: { endDate: w.endDate, country: appState.country.name },
          };
          this._plansById[plan.id] = plan;

          return `
            <div class="item-card lw-card">
              <div style="display:flex;align-items:center;gap:16px;">
                <div class="lw-badge"><div class="lw-num">${w.dayCount}</div><div class="lw-lbl">days</div></div>
                <div>
                  <h4>${Utils.formatDate(w.startDate, { month: "short", day: "numeric" })} – ${Utils.formatDate(w.endDate, { month: "short", day: "numeric", year: "numeric" })}</h4>
                  <div class="item-sub">${w.needBridgeDay ? '<i class="fa-solid fa-bridge"></i> Needs a bridge day off' : '<i class="fa-solid fa-circle-check"></i> No extra day off needed'}</div>
                </div>
              </div>
              ${this.saveButtonHtml(plan)}
            </div>`;
        })
        .join("");

      return `${head}<div class="cards-grid">${cards}</div>`;
    } catch (e) {
      return head + this.errorState(`Couldn't load long weekends for ${appState.country.name}.`);
    }
  }

  afterRender() {
    if (this._plansById) this.bindSaveButtons(document, this._plansById);
  }
}
