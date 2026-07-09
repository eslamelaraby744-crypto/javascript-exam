/* ============================================================
   views/CurrencyView.js
   ============================================================ */

class CurrencyView extends BaseView {
  constructor() {
    super();
    this.from = appState.lastCurrencyFrom || "USD";
    this.to = appState.lastCurrencyTo || "EUR";
    this.quickTargets = ["USD", "EUR", "GBP", "SAR", "AED", "EGP"];
  }

  async render() {
    const head = this.banner({
      colorClass: "banner-amber",
      icon: "fa-money-bill-transfer",
      title: "Currency Converter",
      desc: "Convert between currencies with live exchange rates - essential for travel planning",
    });

    try {
      const { rates } = await CurrencyService.getRates("USD");
      const codes = Object.keys(rates).sort();
      this._codes = codes;

      const options = (selected) =>
        codes.map((c) => `<option value="${c}" ${c === selected ? "selected" : ""}>${c}</option>`).join("");

      return `
        ${head}
        <div class="card currency-box">
          <label style="font-size:12.5px;font-weight:700;color:var(--text-600);">Amount</label>
          <input type="number" id="cv-amount" class="amount-input" value="100" min="0" step="any" />

          <div class="currency-row">
            <div class="currency-select">
              <i class="fa-solid fa-earth-americas"></i>
              <div style="width:100%;">
                <div style="font-size:11px;color:var(--text-600);">From</div>
                <select id="cv-from">${options(this.from)}</select>
              </div>
            </div>
            <button class="swap-btn" id="cv-swap" title="Swap currencies"><i class="fa-solid fa-arrows-rotate"></i></button>
            <div class="currency-select">
              <i class="fa-solid fa-earth-americas"></i>
              <div style="width:100%;">
                <div style="font-size:11px;color:var(--text-600);">To</div>
                <select id="cv-to">${options(this.to)}</select>
              </div>
            </div>
          </div>

          <button class="btn btn-primary btn-lg btn-block" id="cv-convert"><i class="fa-solid fa-calculator"></i> Convert</button>

          <div class="result-box" id="cv-result" style="display:none;"></div>
        </div>

        <div class="card panel">
          <div class="section-title"><i class="fa-solid fa-star" style="color:var(--amber-600)"></i> Quick Convert</div>
          <p class="section-desc">100 ${this.from} converted to popular currencies</p>
          <div class="quick-grid" id="cv-quick">${this.loadingRow("Calculating…")}</div>
        </div>
      `;
    } catch (e) {
      return head + this.errorState("Live exchange rates are unavailable right now.");
    }
  }

  afterRender() {
    const amountEl = Utils.qs("#cv-amount");
    const fromEl = Utils.qs("#cv-from");
    const toEl = Utils.qs("#cv-to");
    const swapBtn = Utils.qs("#cv-swap");
    const convertBtn = Utils.qs("#cv-convert");

    convertBtn.addEventListener("click", () => this._convert(amountEl, fromEl, toEl));
    swapBtn.addEventListener("click", () => {
      [fromEl.value, toEl.value] = [toEl.value, fromEl.value];
      this._convert(amountEl, fromEl, toEl);
    });
    fromEl.addEventListener("change", () => this._refreshQuick(fromEl.value));

    this._convert(amountEl, fromEl, toEl);
    this._refreshQuick(fromEl.value);
  }

  async _convert(amountEl, fromEl, toEl) {
    const amount = Number(amountEl.value) || 0;
    const from = fromEl.value;
    const to = toEl.value;
    appState.lastCurrencyFrom = from;
    appState.lastCurrencyTo = to;

    const resultBox = Utils.qs("#cv-result");
    resultBox.style.display = "block";
    resultBox.innerHTML = this.loadingRow("Converting…");
    try {
      const { result, rate } = await CurrencyService.convert(amount, from, to);
      resultBox.innerHTML = `
        <div class="result-value">${amount.toLocaleString()} ${from} = ${result.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${to}</div>
        <div class="result-rate">1 ${from} = ${rate.toFixed(4)} ${to}</div>`;
    } catch (e) {
      resultBox.innerHTML = `<div class="result-rate">Couldn't convert right now — try again.</div>`;
    }
  }

  async _refreshQuick(from) {
    const box = Utils.qs("#cv-quick");
    Utils.qs(".section-desc", box.closest(".card")).textContent = `100 ${from} converted to popular currencies`;
    try {
      const { rates } = await CurrencyService.getRates(from);
      const targets = this.quickTargets.filter((c) => c !== from);
      box.innerHTML = targets
        .map((c) => {
          const val = rates[c] ? (100 * rates[c]).toLocaleString(undefined, { maximumFractionDigits: 2 }) : "—";
          return `
            <div class="quick-chip">
              <div class="qc-pair">${from} → ${c}</div>
              <div class="qc-val">${val}</div>
            </div>`;
        })
        .join("");
    } catch (e) {
      box.innerHTML = `<div class="item-sub">Quick convert unavailable right now.</div>`;
    }
  }
}
