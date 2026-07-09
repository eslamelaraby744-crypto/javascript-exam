/* ============================================================
   views/BaseView.js — shared helpers for every view
   ============================================================ */

class BaseView {
  /** Colored hero banner used at the top of every section page */
  banner({ colorClass, icon, title, desc, actionHtml = "" }) {
    return `
      <div class="banner ${colorClass}">
        <div class="banner-left">
          <div class="banner-icon"><i class="fa-solid ${icon}"></i></div>
          <div>
            <h2>${title}</h2>
            <p>${desc}</p>
          </div>
        </div>
        ${actionHtml ? `<div class="banner-action">${actionHtml}</div>` : ""}
      </div>`;
  }

  emptyState({ icon, title, desc, ctaLabel = "Go to Dashboard", ctaHref = "/" }) {
    return `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid ${icon}"></i></div>
        <h3>${title}</h3>
        <p>${desc}</p>
        <a href="${ctaHref}" data-link class="btn btn-primary"><i class="fa-solid fa-globe"></i> ${ctaLabel}</a>
      </div>`;
  }

  noCountrySelected(extraDesc = "Select a country from the dashboard to continue") {
    return this.emptyState({
      icon: "fa-earth-americas",
      title: "No Country Selected",
      desc: extraDesc,
    });
  }

  noCitySelected(extraDesc = "Select a country and city from the dashboard to continue") {
    return this.emptyState({
      icon: "fa-city",
      title: "No City Selected",
      desc: extraDesc,
    });
  }

  loadingRow(label = "Loading…") {
    return `<div class="loading-row"><i class="fa-solid fa-circle-notch spin"></i> ${label}</div>`;
  }

  errorState(message) {
    return `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <h3>Couldn't load this data</h3>
        <p>${message}</p>
      </div>`;
  }

  /** Renders (and wires up) a heart-shaped save toggle button for a plan item */
  saveButtonHtml(plan) {
    const saved = PlansStore.isSaved(plan.id);
    return `<button class="save-btn ${saved ? "saved" : ""}" data-save-id="${plan.id}" title="${saved ? "Remove from My Plans" : "Save to My Plans"}">
      <i class="fa-solid fa-heart"></i>
    </button>`;
  }

  bindSaveButtons(root, plansById) {
    Utils.qsa("[data-save-id]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const plan = plansById[btn.dataset.saveId];
        if (!plan) return;
        const nowSaved = PlansStore.toggle(plan);
        btn.classList.toggle("saved", nowSaved);
        btn.title = nowSaved ? "Remove from My Plans" : "Save to My Plans";
        Utils.toast(nowSaved ? "Saved to My Plans" : "Removed from My Plans", "success");
      });
    });
  }

  destroy() {
    // Override in subclasses if timers/listeners need cleanup
  }
}
