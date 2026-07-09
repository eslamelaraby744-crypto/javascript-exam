/* ============================================================
   router.js — tiny History-API router
   ============================================================ */

class Router {
  constructor(routes, outletSelector = "#view-root") {
    this.routes = routes; // { "/path": ViewClass }
    this.outlet = document.querySelector(outletSelector);
    this.currentView = null;

    // pushState with an absolute path (e.g. "/holidays") throws a
    // SecurityError on the file:// origin, so when the app is opened
    // by double-clicking index.html we transparently fall back to
    // hash-based routing ("#/holidays"). Serve the folder over
    // http(s) (Live Server, `npx serve`, etc.) to get the clean
    // "/holidays" URLs the assignment's bonus asks for.
    this.useHash = window.location.protocol === "file:";

    window.addEventListener(this.useHash ? "hashchange" : "popstate", () => this._render());

    // Intercept clicks on any [data-link] anchor for SPA navigation
    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-link]");
      if (!link) return;
      e.preventDefault();
      this.navigate(link.getAttribute("href"));
    });
  }

  currentPath() {
    if (this.useHash) {
      const h = window.location.hash.replace(/^#/, "");
      return h || "/";
    }
    return window.location.pathname || "/";
  }

  navigate(path) {
    if (path === this.currentPath()) return;
    if (this.useHash) {
      window.location.hash = "#" + path; // triggers hashchange -> _render()
    } else {
      window.history.pushState({}, "", path);
      this._render();
    }
  }

  init() {
    this._render();
  }

  _matchRoute(path) {
    return this.routes[path] || this.routes["/"];
  }

  async _render() {
    const path = this.currentPath();
    const config = this._matchRoute(path);

    if (this.currentView?.destroy) this.currentView.destroy();

    this.outlet.innerHTML = `<div class="loading-row"><i class="fa-solid fa-circle-notch spin"></i> Loading…</div>`;

    const view = new config.view();
    this.currentView = view;

    try {
      const html = await view.render();
      // Guard against the user navigating away while this view was loading
      if (this.currentView !== view) return;
      this.outlet.innerHTML = html;
      view.afterRender?.();
    } catch (err) {
      console.error("Router render error:", err);
      this.outlet.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
          <h3>Something went wrong</h3>
          <p>${err.message || "Could not load this page. Please try again."}</p>
          <button class="btn btn-primary" onclick="location.reload()">Reload</button>
        </div>`;
    }

    App.onRouteChanged(path, config);
  }
}
