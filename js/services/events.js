/* ============================================================
   services/events.js — Ticketmaster Discovery API
   Falls back to generated mock events (per the assignment's own
   flow diagram) when no API key is configured, the request fails,
   or the city genuinely has nothing listed.
   ============================================================ */

class EventsService {
  static BASE = "https://app.ticketmaster.com/discovery/v2/events.json";

  // Plug your own key from the course's Postman collection here.
  // Left blank on purpose — the app works fully without it thanks
  // to the mock fallback below.
  static API_KEY = "";

  static async getEvents(cityName) {
    if (!EventsService.API_KEY) {
      return EventsService._mock(cityName);
    }
    try {
      const url = `${EventsService.BASE}?apikey=${EventsService.API_KEY}&city=${encodeURIComponent(cityName)}&size=12`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Events request failed (${res.status})`);
      const data = await res.json();
      const list = data?._embedded?.events;
      if (!list || !list.length) return EventsService._mock(cityName);

      return list.map((ev) => ({
        id: ev.id,
        title: ev.name,
        category: ev.classifications?.[0]?.segment?.name || "Event",
        date: ev.dates?.start?.localDate || null,
        venue: ev._embedded?.venues?.[0]?.name || cityName,
        image: ev.images?.[0]?.url || null,
        url: ev.url,
        isMock: false,
      }));
    } catch (e) {
      console.warn("EventsService: live API failed, using mock data", e);
      return EventsService._mock(cityName);
    }
  }

  /** Deterministic-ish mock events so the UI always has something to show */
  static _mock(cityName) {
    const seed = [...cityName].reduce((s, c) => s + c.charCodeAt(0), 0);
    const today = new Date();

    return EVENT_TEMPLATES.map((tpl, i) => {
      const daysAhead = ((seed + i * 7) % 45) + 2;
      const date = new Date(today);
      date.setDate(date.getDate() + daysAhead);
      return {
        id: Utils.uid(["mock", cityName, tpl.title]),
        title: tpl.title,
        category: tpl.category,
        date: date.toISOString().slice(0, 10),
        venue: `${cityName} ${["Arena", "Hall", "Square", "Center", "Park"][i % 5]}`,
        image: null,
        icon: tpl.icon,
        url: null,
        isMock: true,
      };
    });
  }
}
