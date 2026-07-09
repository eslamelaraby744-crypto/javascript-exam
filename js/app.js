/* ============================================================
   app.js — wires everything together
   ============================================================ */

const routes = {
  "/": { view: DashboardView, title: "Dashboard", subtitle: "Welcome back! Ready to plan your next adventure?", nav: "dashboard" },
  "/holidays": { view: HolidaysView, title: "Holidays", subtitle: "Explore public holidays around the world", nav: "holidays" },
  "/events": { view: EventsView, title: "Events", subtitle: "Find concerts, sports, and entertainment", nav: "events" },
  "/weather": { view: WeatherView, title: "Weather", subtitle: "Check forecasts for any destination", nav: "weather" },
  "/long-weekends": { view: LongWeekendsView, title: "Long Weekends", subtitle: "Find the perfect mini-trip opportunities", nav: "long-weekends" },
  "/currency": { view: CurrencyView, title: "Currency", subtitle: "Convert currencies with live exchange rates", nav: "currency" },
  "/sun-times": { view: SunTimesView, title: "Sun Times", subtitle: "Check sunrise and sunset times worldwide", nav: "sun-times" },
  "/plans": { view: MyPlansView, title: "My Plans", subtitle: "Your saved holidays and events", nav: "plans" },
};

const App = {
  router: null,

  init() {
    App.router = new Router(routes);
    App.router.init();
    App._startClock();

    window.addEventListener("plans:updated", (e) => {
      const el = Utils.qs("#dash-saved-count");
      if (el) el.textContent = e.detail.length;
    });
  },

  refresh() {
    App.router._render();
  },

  onRouteChanged(path, config) {
    document.title = `${config.title} · Wanderlust`;
    Utils.qs("#page-title").textContent = config.title;
    Utils.qs("#page-subtitle").textContent = config.subtitle;
    Utils.qsa(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === config.nav);
    });
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  },

  _startClock() {
    const tick = () => {
      const el = Utils.qs("#clock-text");
      if (el) {
        el.textContent = new Date().toLocaleString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
      }
    };
    tick();
    setInterval(tick, 1000 * 30);
  },
};

document.addEventListener("DOMContentLoaded", App.init);
