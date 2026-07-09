/* ============================================================
   state.js — OOP state management
   ============================================================ */

/**
 * Holds the user's current dashboard selection (country / city / year)
 * in memory so every view can read the same "trip context".
 */
class AppState {
  constructor() {
    this.country = null;   // { code, name }
    this.city = null;      // { name, lat, lon, isCapital }
    this.year = new Date().getFullYear();
    this._listeners = [];
  }

  hasSelection() {
    return !!this.country;
  }

  setSelection({ country, city, year }) {
    if (country !== undefined) this.country = country;
    if (city !== undefined) this.city = city;
    if (year !== undefined) this.year = year;
    this._emit();
  }

  onChange(fn) {
    this._listeners.push(fn);
    return () => (this._listeners = this._listeners.filter((f) => f !== fn));
  }

  _emit() {
    this._listeners.forEach((fn) => fn(this));
  }
}

/**
 * Everything to do with "My Plans" lives here. This is the ONLY part
 * of the app backed by localStorage (per the assignment spec) — no
 * backend endpoint is used for saved plans.
 */
class PlansStore {
  static KEY = "wanderlust_plans_v1";

  static _read() {
    try {
      const raw = localStorage.getItem(PlansStore.KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("PlansStore: failed to read localStorage", e);
      return [];
    }
  }

  static _write(list) {
    try {
      localStorage.setItem(PlansStore.KEY, JSON.stringify(list));
      window.dispatchEvent(new CustomEvent("plans:updated", { detail: list }));
    } catch (e) {
      console.error("PlansStore: failed to write localStorage", e);
      Utils.toast("Could not save — storage might be full", "error");
    }
  }

  static getAll() {
    return PlansStore._read();
  }

  static getByType(type) {
    return PlansStore._read().filter((p) => p.type === type);
  }

  static isSaved(id) {
    return PlansStore._read().some((p) => p.id === id);
  }

  static toggle(plan) {
    const list = PlansStore._read();
    const idx = list.findIndex((p) => p.id === plan.id);
    if (idx >= 0) {
      list.splice(idx, 1);
      PlansStore._write(list);
      return false; // now unsaved
    }
    list.unshift({ ...plan, savedAt: new Date().toISOString() });
    PlansStore._write(list);
    return true; // now saved
  }

  static remove(id) {
    const list = PlansStore._read().filter((p) => p.id !== id);
    PlansStore._write(list);
  }

  static clear() {
    PlansStore._write([]);
  }
}

// Single shared instance used across the whole app
const appState = new AppState();
