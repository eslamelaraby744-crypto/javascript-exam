/* ============================================================
   views/EventsView.js
   ============================================================ */

class EventsView extends BaseView {
  async render() {
    const head = this.banner({
      colorClass: "banner-purple",
      icon: "fa-ticket",
      title: "Events Explorer",
      desc: "Discover concerts, sports, theatre and more in cities worldwide",
    });

    if (!appState.hasSelection()) {
      return head + this.noCountrySelected("Select a country and city from the dashboard to discover events");
    }
    if (!appState.city) {
      return head + this.noCitySelected("Select a country and city from the dashboard to discover events");
    }

    try {
      const events = await EventsService.getEvents(appState.city.name);
      if (!events.length) {
        return head + this.emptyState({ icon: "fa-ticket", title: "No Events Found", desc: `No events found in ${appState.city.name} right now.` });
      }

      this._plansById = {};
      const cards = events
        .map((ev) => {
          const plan = {
            id: Utils.uid(["event", appState.city.name, ev.id]),
            type: "event",
            title: ev.title,
            subtitle: ev.category,
            date: ev.date,
            meta: { venue: ev.venue, city: appState.city.name },
          };
          this._plansById[plan.id] = plan;

          const media = ev.image
            ? `<img class="item-img" src="${ev.image}" alt="${ev.title}" />`
            : `<div class="item-img" style="display:flex;align-items:center;justify-content:center;background:#f3e8ff;color:#8b5cf6;font-size:34px;"><i class="fa-solid ${ev.icon || "fa-ticket"}"></i></div>`;

          return `
            <div class="item-card">
              ${media}
              <div class="item-card-top">
                <span class="item-badge" style="background:#f3e8ff;color:#7c3aed;">${ev.category}</span>
                ${this.saveButtonHtml(plan)}
              </div>
              <h4>${ev.title}</h4>
              <div class="item-sub"><i class="fa-solid fa-location-dot"></i> ${ev.venue}</div>
              ${ev.date ? `<div class="item-date"><i class="fa-regular fa-calendar"></i> ${Utils.formatDate(ev.date)}</div>` : ""}
              ${ev.isMock ? `<div class="item-sub" style="color:var(--text-400);font-style:italic;">Sample listing</div>` : ""}
            </div>`;
        })
        .join("");

      return `${head}<div class="cards-grid">${cards}</div>`;
    } catch (e) {
      return head + this.errorState(`Couldn't load events for ${appState.city.name}.`);
    }
  }

  afterRender() {
    if (this._plansById) this.bindSaveButtons(document, this._plansById);
  }
}
