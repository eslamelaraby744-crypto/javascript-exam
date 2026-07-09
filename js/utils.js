/* ============================================================
   utils.js — small shared helpers (kept framework-free)
   ============================================================ */

const Utils = {
  qs(sel, root = document) { return root.querySelector(sel); },
  qsa(sel, root = document) { return [...root.querySelectorAll(sel)]; },

  el(tag, attrs = {}, html = "") {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "class") node.className = v;
      else node.setAttribute(k, v);
    });
    if (html) node.innerHTML = html;
    return node;
  },

  formatDate(dateStr, opts = { weekday: "short", month: "short", day: "numeric", year: "numeric" }) {
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString("en-US", opts);
  },

  formatTime(date) {
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
  },

  daysBetween(a, b) {
    const ms = new Date(b) - new Date(a);
    return Math.round(ms / 86400000);
  },

  isUpcoming(dateStr) {
    const d = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d >= today;
  },

  uid(parts) {
    return parts.join("::").toLowerCase().replace(/\s+/g, "-");
  },

  debounce(fn, delay = 300) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), delay);
    };
  },

  // Maps Open-Meteo "weather_code" to a Font Awesome icon + label
  weatherIcon(code) {
    const map = {
      0: ["fa-sun", "Clear sky"],
      1: ["fa-cloud-sun", "Mostly clear"],
      2: ["fa-cloud-sun", "Partly cloudy"],
      3: ["fa-cloud", "Overcast"],
      45: ["fa-smog", "Fog"],
      48: ["fa-smog", "Icy fog"],
      51: ["fa-cloud-rain", "Light drizzle"],
      53: ["fa-cloud-rain", "Drizzle"],
      55: ["fa-cloud-rain", "Heavy drizzle"],
      61: ["fa-cloud-showers-heavy", "Light rain"],
      63: ["fa-cloud-showers-heavy", "Rain"],
      65: ["fa-cloud-showers-heavy", "Heavy rain"],
      71: ["fa-snowflake", "Light snow"],
      73: ["fa-snowflake", "Snow"],
      75: ["fa-snowflake", "Heavy snow"],
      80: ["fa-cloud-rain", "Rain showers"],
      81: ["fa-cloud-rain", "Showers"],
      82: ["fa-cloud-showers-heavy", "Violent showers"],
      95: ["fa-bolt", "Thunderstorm"],
      96: ["fa-bolt", "Thunderstorm w/ hail"],
      99: ["fa-bolt", "Severe thunderstorm"],
    };
    return map[code] || ["fa-cloud", "Unknown"];
  },

  toast(message, type = "success") {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const icon = type === "error" ? "fa-circle-exclamation" : "fa-circle-check";
    const node = Utils.el("div", { class: `toast ${type}` }, `<i class="fa-solid ${icon}"></i><span>${message}</span>`);
    root.appendChild(node);
    setTimeout(() => {
      node.style.transition = "opacity .25s";
      node.style.opacity = "0";
      setTimeout(() => node.remove(), 250);
    }, 2600);
  },
};
