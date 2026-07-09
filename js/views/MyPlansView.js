/* ============================================================
   views/MyPlansView.js
   ============================================================ */

class MyPlansView extends BaseView {
  constructor() {
    super();
    this.activeTab = "all";
  }

  async render() {
    const all = PlansStore.getAll();
    const counts = {
      all: all.length,
      holiday: all.filter((p) => p.type === "holiday").length,
      event: all.filter((p) => p.type === "event").length,
      longWeekend: all.filter((p) => p.type === "longWeekend").length,
    };

    const head = `
      <div class="banner banner-pink">
        <div class="banner-left">
          <div class="banner-icon"><i class="fa-solid fa-heart"></i></div>
          <div>
            <h2>My Saved Plans</h2>
            <p>Your saved holidays, events, and trip ideas all in one place</p>
          </div>
        </div>
        <div class="banner-action">
          <button class="btn btn-danger-outline" id="plans-clear-all" ${all.length ? "" : "disabled"}><i class="fa-solid fa-trash"></i> Clear All</button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${this.activeTab === "all" ? "active" : ""}" data-tab="all"><i class="fa-solid fa-layer-group"></i> All <span class="count">${counts.all}</span></button>
        <button class="tab-btn ${this.activeTab === "holiday" ? "active" : ""}" data-tab="holiday"><i class="fa-regular fa-calendar-check"></i> Holidays <span class="count">${counts.holiday}</span></button>
        <button class="tab-btn ${this.activeTab === "event" ? "active" : ""}" data-tab="event"><i class="fa-solid fa-ticket"></i> Events <span class="count">${counts.event}</span></button>
        <button class="tab-btn ${this.activeTab === "longWeekend" ? "active" : ""}" data-tab="longWeekend"><i class="fa-solid fa-umbrella-beach"></i> Long Weekends <span class="count">${counts.longWeekend}</span></button>
      </div>

      <div id="plans-list-root"></div>`;

    this._all = all;
    return head;
  }

  afterRender() {
    Utils.qs("#plans-clear-all").addEventListener("click", () => {
      if (!confirm("Remove all saved plans? This can't be undone.")) return;
      PlansStore.clear();
      Utils.toast("All plans cleared", "success");
      App.refresh();
    });

    Utils.qsa(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.activeTab = btn.dataset.tab;
        Utils.qsa(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        this._renderList();
      });
    });

    this._renderList();
  }

  _renderList() {
    const root = Utils.qs("#plans-list-root");
    const list = this.activeTab === "all" ? this._all : this._all.filter((p) => p.type === this.activeTab);

    if (!list.length) {
      root.innerHTML = this.emptyState({
        icon: "fa-heart-crack",
        title: "No Saved Plans Yet",
        desc: "Start exploring and save holidays, events, or long weekends you like!",
        ctaLabel: "Start Exploring",
        ctaHref: "/",
      });
      return;
    }

    const typeMeta = {
      holiday: { icon: "fa-calendar-check", color: "#059669", bg: "#d1fae5", label: "Holiday" },
      event: { icon: "fa-ticket", color: "#7c3aed", bg: "#f3e8ff", label: "Event" },
      longWeekend: { icon: "fa-umbrella-beach", color: "#d97706", bg: "#fef3c7", label: "Long Weekend" },
    };

    root.innerHTML = `<div class="cards-grid">${list
      .map((p) => {
        const m = typeMeta[p.type];
        return `
          <div class="item-card">
            <div class="item-card-top">
              <span class="item-badge" style="background:${m.bg};color:${m.color};"><i class="fa-solid ${m.icon}"></i> ${m.label}</span>
              <button class="save-btn saved" data-remove-id="${p.id}" title="Remove"><i class="fa-solid fa-trash"></i></button>
            </div>
            <h4>${p.title}</h4>
            ${p.subtitle ? `<div class="item-sub">${p.subtitle}</div>` : ""}
            <div class="item-date"><i class="fa-regular fa-calendar"></i> ${Utils.formatDate(p.date)}</div>
            ${p.meta?.city || p.meta?.country ? `<div class="item-sub"><i class="fa-solid fa-location-dot"></i> ${p.meta.city || p.meta.country}</div>` : ""}
          </div>`;
      })
      .join("")}</div>`;

    Utils.qsa("[data-remove-id]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        PlansStore.remove(btn.dataset.removeId);
        Utils.toast("Removed from My Plans", "success");
        this._all = PlansStore.getAll();
        this._renderList();
        Utils.qs("#plans-clear-all").disabled = this._all.length === 0;
        Utils.qsa(".tab-btn").forEach((b) => {
          const t = b.dataset.tab;
          const n = t === "all" ? this._all.length : this._all.filter((p) => p.type === t).length;
          Utils.qs(".count", b).textContent = n;
        });
      });
    });
  }
}
