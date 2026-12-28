(() => {
  const STORAGE_KEY = "jk2027_trip_workbench_v1";
  const DATA = window.TRIP_DATA;

  const DEFAULT_STATE = {
    currency: "EUR",
    tryRate: DATA.meta.fx.TRY,
    countryFilter: "all",
    regionFilter: "all",
    statusFilter: "all",
    search: "",
    flightRouteId: "route-b",
    flightTier: "mid",
    nights: { tokyo: 6, kyoto: 4, transit: 1, seoul: 3 },
    hotels: {
      tokyo: "htl-blossom",
      kyoto: "htl-nohga",
      transit: "htl-hikone",
      seoul: "htl-l7"
    },
    dailyFoodEur2: 110,
    includeDailyFood: true,
    includeMaybeInBudget: false,
    statuses: {},
    itemNotes: {},
    globalNotes: "",
    customItems: []
  };

  let state = loadState();
  let activeSectionId = "sec-alerts";
  let observer = null;

  function loadState() {
    let base = structuredClone(DEFAULT_STATE);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        base = {
          ...base,
          ...parsed,
          nights: { ...DEFAULT_STATE.nights, ...(parsed.nights || {}) },
          hotels: { ...DEFAULT_STATE.hotels, ...(parsed.hotels || {}) },
          statuses: { ...(parsed.statuses || {}) },
          itemNotes: { ...(parsed.itemNotes || {}) },
          customItems: Array.isArray(parsed.customItems) ? parsed.customItems : []
        };
      }
    } catch {}
    try {
      const m = location.hash.match(/picks=([^&]+)/);
      if (m && m[1]) {
        const json = decodeURIComponent(escape(atob(m[1].replace(/-/g, "+").replace(/_/g, "/"))));
        const shared = JSON.parse(json);
        base = {
          ...base,
          ...shared,
          nights: { ...base.nights, ...(shared.nights || {}) },
          hotels: { ...base.hotels, ...(shared.hotels || {}) },
          statuses: { ...(shared.statuses || {}) },
          itemNotes: { ...(shared.itemNotes || {}) },
          customItems: Array.isArray(shared.customItems) ? shared.customItems : base.customItems
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(base));
        history.replaceState(null, "", location.pathname + location.search);
        setTimeout(() => toast("Loaded shared picks and notes"), 300);
      }
    } catch {}
    return base;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function buildShareUrl() {
    const payload = {
      flightRouteId: state.flightRouteId,
      flightTier: state.flightTier,
      nights: state.nights,
      hotels: state.hotels,
      statuses: state.statuses,
      itemNotes: state.itemNotes,
      globalNotes: state.globalNotes,
      customItems: state.customItems
    };
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return location.origin + location.pathname + "#picks=" + b64;
  }

  function allItems() {
    return [...DATA.items, ...state.customItems];
  }

  function getStatus(id) {
    return state.statuses[id] || "undecided";
  }

  function fmt(eurAmount, forceCurrency) {
    const cur = forceCurrency || state.currency;
    const val = cur === "TRY" ? Math.round(eurAmount * state.tryRate) : Math.round(eurAmount);
    return (cur === "TRY" ? "₺" : "€") + val.toLocaleString("en-US");
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let lastDismissed = null;

  function toast(msg, opts) {
    const el = document.getElementById("toast");
    const duration = (opts && opts.duration) || 2400;
    if (opts && opts.undoId) {
      el.innerHTML = `
        <span class="toast-msg">${esc(msg)}</span>
        <span class="toast-actions">
          <button class="toast-btn" id="toastUndoBtn" data-undo-id="${esc(opts.undoId)}">Undo</button>
          <button class="toast-link" id="toastArchiveBtn">Archive</button>
        </span>
      `;
    } else {
      el.innerHTML = `<span class="toast-msg">${esc(msg)}</span>`;
    }
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), duration);
  }

  function computeBudget() {
    const route = DATA.flightRoutes.find(r => r.id === state.flightRouteId) || DATA.flightRoutes[0];
    const flightCost =
      state.flightTier === "low" ? route.costLow :
      state.flightTier === "high" ? route.costHigh : route.costMid;

    const findHotel = (group, id) =>
      (DATA.hotels[group] || []).find(h => h.id === id) || DATA.hotels[group][0];

    const hTokyo = findHotel("tokyo", state.hotels.tokyo);
    const hKyoto = findHotel("kyoto", state.hotels.kyoto);
    const hTransit = findHotel("transit", state.hotels.transit);
    const hSeoul = findHotel("seoul", state.hotels.seoul);

    const transitNights = hTransit.id === "htl-none" ? 0 : state.nights.transit;
    const hotelBreakdown = [
      { city: "Tokyo", hotel: hTokyo, nights: state.nights.tokyo, cost: hTokyo.priceNight * state.nights.tokyo },
      { city: "Kyoto", hotel: hKyoto, nights: state.nights.kyoto, cost: hKyoto.priceNight * state.nights.kyoto },
      { city: "Transit Night", hotel: hTransit, nights: transitNights, cost: hTransit.priceNight * transitNights },
      { city: "Seoul", hotel: hSeoul, nights: state.nights.seoul, cost: hSeoul.priceNight * state.nights.seoul }
    ];
    const hotelsCost = hotelBreakdown.reduce((s, x) => s + x.cost, 0);
    const totalNights = state.nights.tokyo + state.nights.kyoto + transitNights + state.nights.seoul;
    const koreaPct = totalNights > 0 ? Math.round((state.nights.seoul / totalNights) * 100) : 0;
    const transitCost = DATA.transitBaseline.costFor2;

    const items = allItems();
    const approvedItems = items.filter(it => getStatus(it.id) === "approved");
    const maybeItems = items.filter(it => getStatus(it.id) === "maybe");
    const dismissedItems = items.filter(it => getStatus(it.id) === "dismissed");
    const includedItems = state.includeMaybeInBudget ? [...approvedItems, ...maybeItems] : approvedItems;
    const activitiesCost = includedItems.reduce((s, it) => s + (Number(it.costEur2) || 0), 0);

    const dailyDays = Math.max(totalNights + 1, 1);
    const dailyFoodCost = state.includeDailyFood ? state.dailyFoodEur2 * dailyDays : 0;
    const total = flightCost + hotelsCost + transitCost + activitiesCost + dailyFoodCost;

    return {
      route, flightCost, hotelBreakdown, hotelsCost, totalNights, koreaPct,
      transitCost, approvedItems, maybeItems, dismissedItems, includedItems,
      activitiesCost, dailyDays, dailyFoodCost, total
    };
  }

  function renderChrome() {
    const b = computeBudget();
    document.getElementById("btnEur").classList.toggle("active", state.currency === "EUR");
    document.getElementById("btnTry").classList.toggle("active", state.currency === "TRY");
    document.getElementById("sidebarBudgetVal").textContent = fmt(b.total);
    document.getElementById("sidebarBudgetSub").textContent = `${b.approvedItems.length} approved · ${b.maybeItems.length} maybe`;
    document.getElementById("mobileBudgetVal").textContent = fmt(b.total);
    const arcCount = document.getElementById("sidebarArchiveCount");
    if (arcCount) arcCount.textContent = String(b.dismissedItems.length);
  }

  function renderSidebarNav() {
    const items = allItems();
    const b = computeBudget();
    const topLinks = [
      { id: "sec-alerts", label: "2027 Alerts", count: String(DATA.alerts.length) },
      { id: "sec-logistics", label: "Flights, Nights & Hotels", count: `${b.koreaPct}% KR` }
    ];
    const catLinks = DATA.categories.map(c => {
      const list = items.filter(i => i.category === c.id && getStatus(i.id) !== "dismissed");
      const app = list.filter(i => getStatus(i.id) === "approved").length;
      return {
        id: "cat-" + c.id,
        label: c.label,
        count: app > 0 ? `${app}/${list.length}` : String(list.length)
      };
    });

    const linkHtml = l => `
      <a href="#${l.id}" data-nav-id="${l.id}" class="${activeSectionId === l.id ? "active" : ""}">
        <span>${esc(l.label)}</span>
        <span class="nav-count">${esc(l.count)}</span>
      </a>
    `;

    const archiveLink = {
      id: "sec-archive",
      label: "Archive (Dismissed)",
      count: String(b.dismissedItems.length)
    };

    document.getElementById("sidebarNav").innerHTML =
      topLinks.map(linkHtml).join("") +
      `<div class="sidebar-sep"></div>` +
      catLinks.map(linkHtml).join("") +
      `<div class="sidebar-sep"></div>` +
      linkHtml(archiveLink);
  }

  function updateMetricStrip() {
    const el = document.getElementById("metricStrip");
    if (!el) return;
    const b = computeBudget();
    const totalCount = allItems().length;
    const krClass = b.koreaPct > 25 ? "danger" : "ok";

    el.innerHTML = `
      <div class="stat-cell">
        <div class="stat-label">Approved Pool</div>
        <div class="stat-val ok num">${b.approvedItems.length} / ${totalCount}</div>
        <div class="stat-note num">${b.maybeItems.length} maybe · ${b.dismissedItems.length} dismissed</div>
      </div>
      <div class="stat-cell">
        <div class="stat-label">Seoul Share</div>
        <div class="stat-val ${krClass} num">${b.koreaPct}%</div>
        <div class="stat-note num">${state.nights.seoul} of ${b.totalNights} nights (cap 25%)</div>
      </div>
      <div class="stat-cell">
        <div class="stat-label">Dynamic Total (2 pax)</div>
        <div class="stat-val num">${fmt(b.total)}</div>
        <div class="stat-note num">${fmt(b.total, state.currency === "EUR" ? "TRY" : "EUR")} · click sidebar for breakdown</div>
      </div>
      <div class="stat-cell">
        <div class="stat-label">FX Reference</div>
        <div class="stat-val num">₺${state.tryRate.toFixed(2)}</div>
        <div class="stat-note">per €1 · ¥173 · ₩1,428</div>
      </div>
    `;
  }

  function renderLogisticsHtml() {
    const b = computeBudget();
    const jpPct = Math.max(0, 100 - b.koreaPct);

    const renderHotels = (key, heading, nightsCount) => `
      <h3 class="subhead">${heading} <span class="mono" style="font-size:12px;color:var(--fg-muted);font-weight:400;">(${nightsCount} nt selected)</span></h3>
      <div class="hotel-list">
        ${DATA.hotels[key].map(h => {
          const sel = state.hotels[key] === h.id;
          return `
            <div class="hotel-row ${sel ? "selected" : ""}" data-select-hotel="${key}:${h.id}">
              <img class="hotel-thumb" src="${esc(h.img)}" alt="${esc(h.name)}" loading="lazy" />
              <div>
                <div style="font-weight:600;font-size:14px;">${esc(h.name)} <span style="font-weight:400;color:var(--fg-muted);font-size:12.5px;">· ${esc(h.area)}</span></div>
                <div style="font-size:12.5px;color:var(--fg-secondary);margin-top:2px;">${esc(h.why)}</div>
              </div>
              <div class="hotel-price num">
                <div><strong>${h.priceNight === 0 ? "€0" : fmt(h.priceNight) + "/nt"}</strong></div>
                <div style="font-size:11.5px;color:var(--fg-muted);">${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Official</a>` : "Day-trip base"}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    return `
      <section class="doc-section" id="sec-logistics">
        <div class="section-header">
          <h2>Flights, Night Split &amp; Hotels</h2>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="section-meta">Fare tier:</span>
            <div class="seg-group">
              ${["low", "mid", "high"].map(t => `
                <button class="${state.flightTier === t ? "active" : ""}" data-flight-tier="${t}">
                  ${t === "low" ? "Low" : t === "mid" ? "Mid" : "High"}
                </button>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="split-3">
          ${DATA.flightRoutes.map(r => {
            const sel = state.flightRouteId === r.id;
            const p = state.flightTier === "low" ? r.costLow : state.flightTier === "high" ? r.costHigh : r.costMid;
            return `
              <div class="route-col ${sel ? "selected" : ""}" data-select-route="${r.id}">
                <div class="route-tag">
                  <span>${esc(r.tag)}</span>
                  <span>${sel ? "SELECTED" : "SELECT"}</span>
                </div>
                <div class="route-name">${esc(r.name)}</div>
                <div class="route-path">${esc(r.routing)}</div>
                <div class="route-price num">
                  <span>${fmt(p)}</span>
                  <span style="font-size:11.5px;font-weight:400;color:var(--fg-muted);">${fmt(r.costLow)}–${fmt(r.costHigh)}</span>
                </div>
                <div style="font-size:11.5px;color:var(--fg-muted);">${esc(r.carriers)}</div>
                <ul class="route-list">
                  ${r.pros.map(x => `<li><strong style="color:var(--accent-ok);">+</strong> ${esc(x)}</li>`).join("")}
                  ${r.cons.map(x => `<li><strong style="color:var(--accent-danger);">−</strong> ${esc(x)}</li>`).join("")}
                </ul>
              </div>
            `;
          }).join("")}
        </div>

        <div class="nights-panel">
          <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:14px;">Night Allocation (Target: 14 nights · Seoul max 25%)</strong>
            <span class="mono" style="font-size:12px;color:${b.koreaPct > 25 ? "var(--accent-danger)" : "var(--fg-secondary)"};">
              Japan ${jpPct}% (${b.totalNights - state.nights.seoul} nt) / Seoul ${b.koreaPct}% (${state.nights.seoul} nt) · Total ${b.totalNights} nt
            </span>
          </div>
          <div class="split-bar-track" aria-hidden="true">
            <div class="split-bar-jp" style="width:${jpPct}%;"></div>
            <div class="split-bar-kr ${b.koreaPct > 25 ? "over" : ""}" style="width:${b.koreaPct}%;"></div>
          </div>
          <div class="nights-row">
            ${[
              { key: "tokyo", label: "Tokyo" },
              { key: "kyoto", label: "Kyoto" },
              { key: "transit", label: "Transit Night" },
              { key: "seoul", label: "Seoul" }
            ].map(n => `
              <div class="night-ctrl">
                <span style="font-size:13px;font-weight:500;">${n.label}</span>
                <div class="stepper">
                  <button data-night-delta="${n.key}:-1" aria-label="Decrease ${n.label}">-</button>
                  <strong class="num" style="min-width:16px;text-align:center;">${state.nights[n.key]}</strong>
                  <button data-night-delta="${n.key}:1" aria-label="Increase ${n.label}">+</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        ${renderHotels("tokyo", "Tokyo Hotels", state.nights.tokyo)}
        ${renderHotels("kyoto", "Kyoto Hotels", state.nights.kyoto)}
        ${renderHotels("transit", "Optional 1-Night Transit Stop / Onsen Ryokan", state.hotels.transit === "htl-none" ? 0 : state.nights.transit)}
        ${renderHotels("seoul", "Seoul Hotels", state.nights.seoul)}

        <h3 class="subhead">Domestic Rail &amp; Airport Transfers</h3>
        <div class="callout ok" style="margin-bottom:10px;">
          <div class="callout-label">JR PASS VERDICT: SKIP</div>
          <div class="callout-body">${esc(DATA.transitBaseline.jrPassNote)}</div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Leg / Pass</th><th>Local Reference</th><th class="num">2 Adults Est.</th></tr>
            </thead>
            <tbody>
              ${DATA.transitBaseline.items.map(t => `
                <tr>
                  <td>${esc(t.label)}</td>
                  <td class="mono" style="font-size:12px;color:var(--fg-muted);">${esc(t.local)}</td>
                  <td class="num"><strong>${fmt(t.eur2)}</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderKaisekiBlock() {
    const k = DATA.comparisons.kaiseki;
    return `
      <div class="compare-block">
        <div class="callout-label" style="color:var(--accent-formula);">KAISEKI COMPARISON &amp; BOOKING PLATFORMS</div>
        <div style="font-weight:600;font-size:15px;margin-bottom:4px;">${esc(k.title)}</div>
        <div style="font-size:13.5px;color:var(--fg-secondary);margin-bottom:10px;">${esc(k.verdict)}</div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Dimension</th><th>Kikunoi Honten</th><th>Kyoto Kitcho Arashiyama</th></tr></thead>
            <tbody>
              ${k.rows.map(r => `
                <tr>
                  <td><strong>${esc(r.dim)}</strong></td>
                  <td>${esc(r.a)}</td>
                  <td>${esc(r.b)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div class="platform-cols">
          ${k.platforms.map(p => `
            <div class="platform-col">
              <div style="font-weight:600;margin-bottom:2px;">${esc(p.name)}</div>
              <div style="color:var(--fg-muted);font-size:12px;margin-bottom:5px;">${esc(p.note)}</div>
              <div><strong>Fee:</strong> ${esc(p.fee)}</div>
              <div style="margin-top:3px;"><strong>Cancel:</strong> ${esc(p.cancel)}</div>
              <div style="margin-top:3px;color:var(--fg-secondary);">${esc(p.detail)}</div>
              <div style="margin-top:5px;"><a href="${esc(p.url)}" target="_blank" rel="noopener">Platform site</a></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderItemRow(item) {
    const st = getStatus(item.id);
    const note = state.itemNotes[item.id] || "";
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title + " " + item.region)}`;

    return `
      <article class="item-row status-${st}" data-card-id="${esc(item.id)}">
        <img class="item-photo" src="${esc(item.img || "assets/nijo-castle.jpg")}" alt="${esc(item.title)}" loading="lazy" />
        <div>
          <div class="item-kicker">
            <span>${esc(item.region.toUpperCase())}</span>
            <span>·</span>
            <span>${esc(item.subtag || item.category.toUpperCase())}</span>
            ${item.dateAnchor ? `<span class="anchor">· ${esc(item.dateAnchor)}</span>` : ""}
            ${item.urgency ? `<span class="urgent">· ${esc(item.urgency)}</span>` : ""}
          </div>
          <h3 class="item-title">${esc(item.title)}</h3>
          <div class="item-sub">${esc(item.subtitle)}</div>
          <p class="item-summary">${esc(item.summary)}</p>

          <div class="item-controls">
            <div class="item-price-inline num">
              <strong>${fmt(item.costEur2)}</strong> / 2 pax
              <span>${esc(item.localPrice || item.costLabel)}</span>
            </div>
            <div class="triage-strip" role="group" aria-label="Triage">
              <button class="${st === "approved" ? "active-approved" : ""}" data-set-status="${esc(item.id)}:approved">Approve</button>
              <button class="${st === "maybe" ? "active-maybe" : ""}" data-set-status="${esc(item.id)}:maybe">Maybe</button>
              <button class="${st === "dismissed" ? "active-dismissed" : ""}" data-set-status="${esc(item.id)}:dismissed">Dismiss</button>
              <button class="${note.trim() ? "has-note" : ""}" data-toggle-note="${esc(item.id)}">${note.trim() ? "Note *" : "Note"}</button>
            </div>
          </div>

          <div class="item-links-row">
            <button class="text-toggle" data-toggle-details="${esc(item.id)}">+ Details</button>
            ${(item.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
            <a href="${esc(mapsUrl)}" target="_blank" rel="noopener">Maps</a>
          </div>

          <div class="details-box" id="details-${esc(item.id)}">
            <div><strong>Range:</strong> ${esc(item.costLabel)}</div>
            <ul>
              ${(item.details || []).map(d => `<li>${esc(d)}</li>`).join("")}
            </ul>
          </div>

          <div class="note-box ${note.trim() ? "open" : ""}" id="note-drawer-${esc(item.id)}">
            <textarea
              data-note-input="${esc(item.id)}"
              placeholder="Add note for partner or Phase 2 scheduling..."
            >${esc(note)}</textarea>
          </div>
        </div>
      </article>
    `;
  }

  function getCountry(region) {
    return region === "Seoul" ? "korea" : "japan";
  }

  function filterItems(list) {
    const q = state.search.trim().toLowerCase();
    return list.filter(it => {
      const st = getStatus(it.id);
      if (state.statusFilter === "all" && st === "dismissed") return false;
      if (state.statusFilter !== "all" && st !== state.statusFilter) return false;
      if (state.countryFilter !== "all" && getCountry(it.region) !== state.countryFilter) return false;
      if (state.regionFilter !== "all" && it.region !== state.regionFilter) return false;
      if (q) {
        const hay = [it.title, it.subtitle, it.summary, it.subtag, it.region, it.dateAnchor, ...(it.details || [])]
          .join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderMain() {
    const items = allItems();
    const countries = [
      { id: "all", label: "All" },
      { id: "japan", label: "Japan" },
      { id: "korea", label: "South Korea" }
    ];
    const regions = [
      { id: "all", label: "All Areas" },
      { id: "Tokyo", label: "Tokyo" },
      { id: "Kyoto", label: "Kyoto" },
      { id: "Osaka", label: "Osaka" },
      { id: "Lake Biwa & Nagoya", label: "Biwa / Nagoya" },
      { id: "Kamakura & Fuji", label: "Kamakura / Fuji" },
      { id: "Day Trip (<=2h)", label: "Towns (<=2h)" },
      { id: "Seoul", label: "Seoul" }
    ];
    const statuses = [
      { id: "all", label: "All" },
      { id: "approved", label: "Approved" },
      { id: "maybe", label: "Maybe" },
      { id: "undecided", label: "Undecided" },
      { id: "dismissed", label: `Archived (${items.filter(i => getStatus(i.id) === "dismissed").length})` }
    ];

    const isFiltered =
      state.countryFilter !== "all" ||
      state.regionFilter !== "all" ||
      state.statusFilter !== "all" ||
      state.search.trim().length > 0;
    const totalVisible = filterItems(items).length;

    let html = `
      <header class="doc-header">
        <h1>Japan &amp; Seoul — 27 Feb to 13 Mar 2027</h1>
        <p class="doc-scope">
          Phase 1 option pool for 2 adults (14 nights, max 25% in South Korea). Triage items below, adjust flights and hotels, and share or export selections to schedule dates.
        </p>
      </header>

      <div class="stat-grid" id="metricStrip"></div>

      <section class="doc-section" id="sec-alerts">
        <div class="section-header">
          <h2>2027 Schedule Alerts &amp; Closures</h2>
          <span class="section-meta">${DATA.alerts.length} verified notices</span>
        </div>
        <div class="callout-list">
          ${DATA.alerts.map(a => `
            <div class="callout ${a.severity}">
              <div class="callout-label">${esc(a.label)}</div>
              <div class="callout-title">${esc(a.title)}</div>
              <div class="callout-body">${esc(a.body)}</div>
            </div>
          `).join("")}
        </div>
      </section>

      ${renderLogisticsHtml()}

      <div class="filter-bar" id="poolFilters">
        <div class="filter-row">
          <div class="filter-cell">
            <span class="filter-lbl">Country</span>
            <div class="seg-group" role="group" aria-label="Filter by country">
              ${countries.map(c => `
                <button class="${state.countryFilter === c.id ? "active" : ""}" data-country-filter="${c.id}">${c.label}</button>
              `).join("")}
            </div>
          </div>

          <div class="filter-cell">
            <span class="filter-lbl">Status</span>
            <div class="seg-group" role="group" aria-label="Filter by triage status">
              ${statuses.map(s => `
                <button class="${state.statusFilter === s.id ? "active" : ""}" data-status-filter="${s.id}">${s.label}</button>
              `).join("")}
            </div>
          </div>

          <input class="search-input" type="search" id="poolSearch" value="${esc(state.search)}" placeholder="Search (Mahler, Azuchi, vinyl, K-BBQ)..." />
        </div>

        <div class="filter-row">
          <div class="filter-cell">
            <span class="filter-lbl">Area</span>
            <div class="seg-group" role="group" aria-label="Filter by area">
              ${regions.map(r => `
                <button class="${state.regionFilter === r.id ? "active" : ""}" data-region-filter="${esc(r.id)}">${esc(r.label)}</button>
              `).join("")}
            </div>
          </div>

          ${isFiltered ? `
            <div class="filter-summary mono">
              Showing ${totalVisible} of ${items.length} · <button class="text-toggle" id="clearFiltersBtn">Reset filters</button>
            </div>
          ` : ""}
        </div>
      </div>
    `;

    let renderedSections = 0;
    DATA.categories.forEach(c => {
      const catAll = items.filter(i => i.category === c.id);
      const catActive = catAll.filter(i => getStatus(i.id) !== "dismissed");
      const visible = filterItems(catAll);
      if ((isFiltered || catActive.length === 0) && visible.length === 0) return;
      renderedSections++;
      const appCount = catActive.filter(i => getStatus(i.id) === "approved").length;

      html += `
        <section class="doc-section" id="cat-${c.id}">
          <div class="section-header">
            <h2>${esc(c.label)}</h2>
            <span class="section-meta">${appCount} approved · ${visible.length} active</span>
          </div>
      `;

      if (c.id === "classical" && !isFiltered) {
        html += `
          <div class="callout" style="margin-bottom:14px;">
            <div class="callout-label">COMPOSER SCAN &amp; GAVRIIL POPOV CHECK</div>
            <div class="callout-body">${esc(DATA.comparisons.popovNote)}</div>
          </div>
        `;
      }
      if (c.id === "art" && !isFiltered) {
        html += `
          <div class="callout warn" style="margin-bottom:14px;">
            <div class="callout-label">2027 WINTER EXCLUSIONS VERIFIED</div>
            <div class="callout-body">${esc(DATA.comparisons.artClosureNote)}</div>
          </div>
        `;
      }
      if (c.id === "crafts" && !isFiltered) {
        html += `
          <div class="callout warn" style="margin-bottom:14px;">
            <div class="callout-label">2027 OSAKA HARU BASHO TIMING</div>
            <div class="callout-body">${esc(DATA.comparisons.sumoNote)}</div>
          </div>
        `;
      }
      if (c.id === "dining" && state.countryFilter !== "korea" && state.regionFilter !== "Seoul") {
        html += renderKaisekiBlock();
      }

      html += `<div class="item-list">${visible.map(renderItemRow).join("")}</div>`;
      html += `</section>`;
    });

    if (renderedSections === 0) {
      html += `
        <div style="padding:18px;border:1px solid var(--border);background:var(--surface);font-size:13.5px;color:var(--fg-secondary);margin-bottom:32px;">
          No pool options match the active filters. <button class="text-toggle" id="clearFiltersBtnEmpty">Reset filters</button>
        </div>
      `;
    }

    const dismissedAll = items.filter(it => getStatus(it.id) === "dismissed");
    html += `
      <section class="doc-section" id="sec-archive">
        <div class="section-header">
          <h2>Archive (Dismissed)</h2>
          <span class="section-meta">${dismissedAll.length} dismissed option${dismissedAll.length === 1 ? "" : "s"}</span>
        </div>
        ${dismissedAll.length === 0
          ? `<div style="padding:14px;border:1px solid var(--border);background:var(--surface);font-size:13px;color:var(--fg-muted);">No archived items yet. Dismissed options are removed from the main lists and collected here until you restore or approve them.</div>`
          : `<div class="archive-list">
              ${dismissedAll.map(it => {
                const catLabel = (DATA.categories.find(c => c.id === it.category) || {}).label || it.category;
                const note = (state.itemNotes[it.id] || "").trim();
                return `
                  <div class="archive-row">
                    <div>
                      <div class="item-kicker">
                        <span>${esc(it.region.toUpperCase())}</span>
                        <span>·</span>
                        <span>${esc(catLabel.toUpperCase())}</span>
                      </div>
                      <div style="font-weight:600;font-size:14px;">${esc(it.title)}</div>
                      <div style="font-size:12.5px;color:var(--fg-muted);">${esc(it.subtitle)}</div>
                      ${note ? `<div style="font-size:12px;color:var(--fg-secondary);margin-top:4px;">Note: ${esc(note)}</div>` : ""}
                    </div>
                    <div class="triage-strip">
                      <button data-restore-item="${esc(it.id)}:undecided">Restore</button>
                      <button data-restore-item="${esc(it.id)}:approved">Approve</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>`
        }
      </section>
    `;

    document.getElementById("mainContent").innerHTML = html;
    updateMetricStrip();
    bindScrollSpy();
  }

  function bindScrollSpy() {
    if (observer) observer.disconnect();
    const sections = document.querySelectorAll(".doc-section[id]");
    if (!sections.length) return;
    observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        const id = visible[0].target.id;
        if (id !== activeSectionId) {
          activeSectionId = id;
          document.querySelectorAll("#sidebarNav a").forEach(a => {
            a.classList.toggle("active", a.dataset.navId === id);
          });
        }
      }
    }, { rootMargin: "-10% 0px -72% 0px", threshold: 0 });
    sections.forEach(sec => observer.observe(sec));
  }

  function renderBudgetModal() {
    const b = computeBudget();
    const otherCur = state.currency === "EUR" ? "TRY" : "EUR";

    document.getElementById("budgetModalBody").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);margin-bottom:14px;">
        <div>
          <div class="mono" style="font-size:11px;color:var(--fg-muted);">ESTIMATED TOTAL (${b.totalNights} NIGHTS · 2 ADULTS)</div>
          <div style="font-size:22px;font-weight:600;" class="num">${fmt(b.total)}</div>
          <div style="font-size:12px;color:var(--fg-muted);" class="num">${fmt(b.total, otherCur)} (${DATA.meta.fx.updated})</div>
        </div>
        <div style="text-align:right;">
          <label class="mono" style="display:block;font-size:10.5px;color:var(--fg-muted);margin-bottom:3px;">1 EUR TO TRY</label>
          <input id="fxTryInput" type="number" step="0.1" value="${state.tryRate}" style="width:86px;padding:4px 7px;border:1px solid var(--border-strong);background:var(--bg);font-family:var(--font-mono);font-size:13px;text-align:right;" />
        </div>
      </div>

      <div class="budget-line">
        <div>
          <strong>Flights (${esc(b.route.name)})</strong>
          <div style="font-size:12px;color:var(--fg-muted);">${esc(b.route.routing)} (${state.flightTier} tier)</div>
        </div>
        <strong class="num">${fmt(b.flightCost)}</strong>
      </div>

      <div class="budget-line">
        <div>
          <strong>Hotels (${b.totalNights} nights · Seoul ${b.koreaPct}%)</strong>
          <div style="font-size:12px;color:var(--fg-muted);">
            ${b.hotelBreakdown.filter(x => x.nights > 0).map(x => `${x.city}: ${x.hotel.name} (${x.nights} nt × ${fmt(x.hotel.priceNight)})`).join("<br>")}
          </div>
        </div>
        <strong class="num">${fmt(b.hotelsCost)}</strong>
      </div>

      <div class="budget-line">
        <div>
          <strong>Intercity &amp; Airport Rail</strong>
          <div style="font-size:12px;color:var(--fg-muted);">SmartEX Nozomi + Haruka + AREX + day trips (no JR Pass)</div>
        </div>
        <strong class="num">${fmt(b.transitCost)}</strong>
      </div>

      <div class="budget-line">
        <div style="flex:1;">
          <strong>Approved Pool Items (${b.includedItems.length})</strong>
          <div style="font-size:12px;color:var(--fg-muted);margin-top:3px;">
            ${b.includedItems.length === 0
              ? "None approved yet."
              : b.includedItems.map(it => `- ${esc(it.title)} (${fmt(it.costEur2)})`).join("<br>")}
          </div>
          <label style="display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:12px;color:var(--fg-secondary);cursor:pointer;">
            <input type="checkbox" id="toggleMaybeBudget" ${state.includeMaybeInBudget ? "checked" : ""} />
            Include ${b.maybeItems.length} "Maybe" item(s)
          </label>
        </div>
        <strong class="num">${fmt(b.activitiesCost)}</strong>
      </div>

      <div class="budget-line">
        <div style="flex:1;">
          <label style="display:inline-flex;align-items:center;gap:6px;font-weight:600;cursor:pointer;">
            <input type="checkbox" id="toggleDailyFood" ${state.includeDailyFood ? "checked" : ""} />
            Daily Casual Food &amp; Local Buffer
          </label>
          <div style="font-size:12px;color:var(--fg-muted);margin-top:4px;">
            ${b.dailyDays} days × <strong class="num">${fmt(state.dailyFoodEur2)}</strong>/day for 2 adults
            <input type="range" id="dailyFoodSlider" min="60" max="200" step="10" value="${state.dailyFoodEur2}" style="width:100%;margin-top:5px;" ${state.includeDailyFood ? "" : "disabled"} />
          </div>
        </div>
        <strong class="num">${fmt(b.dailyFoodCost)}</strong>
      </div>

      <div class="budget-line total">
        <div>Grand Total (2 Adults)</div>
        <div style="text-align:right;" class="num">
          <div>${fmt(b.total)}</div>
          <div style="font-size:12px;font-weight:400;color:var(--fg-muted);">${fmt(b.total, otherCur)}</div>
        </div>
      </div>
    `;
  }

  function renderNotesModal() {
    const noted = allItems().filter(it => (state.itemNotes[it.id] || "").trim().length > 0);
    document.getElementById("notesModalBody").innerHTML = `
      <div class="field">
        <label for="globalNotesArea">Global Scratchpad</label>
        <textarea id="globalNotesArea" style="min-height:100px;" placeholder="General preferences, partner notes, or Phase 2 constraints...">${esc(state.globalNotes)}</textarea>
      </div>
      <div class="mono" style="font-size:11px;color:var(--fg-muted);text-transform:uppercase;margin:14px 0 8px;">Item Notes (${noted.length})</div>
      ${noted.length === 0
        ? `<p style="font-size:13px;color:var(--fg-muted);">No item notes yet. Click Note on any option to attach comments.</p>`
        : noted.map(it => `
          <div style="padding:8px 10px;border:1px solid var(--border);background:var(--surface);margin-bottom:7px;">
            <div style="font-weight:600;font-size:13px;">${esc(it.title)} <span class="mono" style="font-weight:400;font-size:11px;color:var(--fg-muted);">[${getStatus(it.id)}]</span></div>
            <div style="font-size:12.5px;color:var(--fg-secondary);margin-top:3px;white-space:pre-wrap;">${esc(state.itemNotes[it.id])}</div>
          </div>
        `).join("")}
    `;
  }

  function buildExportMarkdown() {
    const b = computeBudget();
    const lines = [
      `# Japan & Seoul Trip Pool — Decisions (27 Feb – 13 Mar 2027)`,
      ``,
      `- **Flight Route:** ${b.route.name} (${b.route.routing})`,
      `- **Nights:** Tokyo ${state.nights.tokyo} · Kyoto ${state.nights.kyoto} · Transit ${state.hotels.transit === "htl-none" ? 0 : state.nights.transit} · Seoul ${state.nights.seoul} (${b.koreaPct}% Korea)`,
      `- **Hotels:** ${b.hotelBreakdown.filter(x => x.nights > 0).map(x => `${x.city}: ${x.hotel.name}`).join(" | ")}`,
      `- **Est. Total (2 adults):** €${Math.round(b.total).toLocaleString("en-US")} (₺${Math.round(b.total * state.tryRate).toLocaleString("en-US")})`,
      ``
    ];
    const addGroup = (title, list) => {
      lines.push(`## ${title} (${list.length})`);
      if (!list.length) lines.push(`- (None)`);
      else list.forEach(it => {
        const n = (state.itemNotes[it.id] || "").trim();
        lines.push(`- **${it.title}** [${it.region}]${it.dateAnchor ? ` — ${it.dateAnchor}` : ""}${n ? ` — Note: "${n}"` : ""}`);
      });
      lines.push(``);
    };
    addGroup("Approved", b.approvedItems);
    addGroup("Maybe", b.maybeItems);
    addGroup("Dismissed", b.dismissedItems);
    if (state.globalNotes.trim()) {
      lines.push(`## Global Notes`);
      lines.push(state.globalNotes.trim());
    }
    return lines.join("\n");
  }

  // Verified [lat, lng] coordinates for Google My Maps (.kml) export
  const ITEM_COORDS = {
    "cls-spo-mahler5": [37.5136, 127.1043],
    "cls-ynso-mahler1": [35.7302, 139.7082],
    "cls-tmso-ravel": [35.7380, 139.6540],
    "cls-suntory-finale": [35.6669, 139.7406],
    "cls-prokofiev-double": [35.6833, 139.6871],
    "cls-nagoya-firebird": [35.1707, 136.9125],
    "cls-bach-passion": [35.7302, 139.7082],
    "cls-kabukiza": [35.6694, 139.7678],
    "din-kikunoi": [35.0005, 135.7811],
    "din-kitcho": [35.0124, 135.6744],
    "din-pit-inn": [35.6908, 139.7069],
    "din-jazz-kissa": [35.6869, 139.7289],
    "din-kyoto-jazz": [35.0061, 135.7711],
    "din-tokyo-local": [35.6789, 139.7634],
    "din-kyoto-local": [35.0066, 135.7674],
    "his-azuchi": [35.1561, 136.1394],
    "his-hikone": [35.2764, 136.2519],
    "his-sekigahara": [35.3667, 136.4628],
    "his-nagoya": [35.1856, 136.8997],
    "his-nijo-honnoji": [35.0142, 135.7482],
    "his-edo-tokyo": [35.6966, 139.7959],
    "his-kamakura": [35.3167, 139.5357],
    "vin-ochanomizu": [35.6989, 139.7636],
    "vin-shibuya-shinjuku": [35.6619, 139.7011],
    "vin-kyoto": [35.0091, 135.7686],
    "vin-torch-prime1": [35.6620, 139.6988],
    "vin-fromsoft-akiba": [35.6997, 139.7710],
    "nat-nara-omizutori": [34.6890, 135.8442],
    "nat-early-sakura": [35.1892, 139.6525],
    "nat-plum-ume": [34.9504, 135.7478],
    "nat-fuji-easy": [35.6585, 139.7022],
    "nat-hakone": [35.2048, 139.0256],
    "nat-kyoto-nature": [35.0170, 135.6713],
    "sel-kbbq": [37.5572, 127.0118],
    "sel-markets": [37.5700, 126.9997],
    "sel-jazz-vinyl": [37.5356, 127.0018],
    "sel-speakeasies": [37.5798, 126.9708],
    "sel-art-arch": [37.5384, 126.9991],
    "sel-hanok-palace": [37.5794, 126.9910],
    "sel-seongsu-kbeauty": [37.5445, 127.0560],
    "sel-spa-headspa": [37.4369, 126.4567],
    "drk-benfiddich": [35.6901, 139.6967],
    "drk-highfive": [35.6713, 139.7618],
    "drk-zoetrope": [35.6955, 139.6982],
    "drk-yamazaki": [34.8926, 135.6749],
    "drk-fushimi-sake": [34.9301, 135.7601],
    "drk-rocking-chair": [35.0017, 135.7667],
    "art-nezu": [35.6622, 139.7171],
    "art-omotesando": [35.6644, 139.7131],
    "art-roppongi-triangle": [35.6660, 139.7305],
    "art-teamlab-borderless": [35.6612, 139.7407],
    "art-kyocera-kyoto": [35.0127, 135.7836],
    "art-fukuda-kyoto": [35.0135, 135.6754],
    "crf-sumo-osaka": [34.6625, 135.4991],
    "crf-noh-tokyo": [35.6791, 139.7087],
    "crf-tea-uji": [34.8896, 135.8087],
    "crf-kintsugi": [34.9967, 135.7785],
    "crf-woodblock": [35.0020, 135.7628],
    "crf-sakai-knives": [34.5818, 135.4754],
    "osa-sengoku-castle": [34.6873, 135.5262],
    "osa-nakanoshima": [34.6924, 135.4922],
    "osa-hozenji-uranamba": [34.6680, 135.5028],
    "osa-tenma": [34.7054, 135.5122],
    "osa-horie-vinyl": [34.6716, 135.4945],
    "wlk-yanesen": [35.7274, 139.7657],
    "wlk-kagurazaka": [35.7029, 139.7385],
    "wlk-daikanyama": [35.6487, 139.6997],
    "wlk-kiyosumi": [35.6801, 139.8080],
    "wlk-kurama-kibune": [35.1216, 135.7630],
    "wlk-kyoto-dawn": [34.9985, 135.7793],
    "twn-nikko": [36.7581, 139.5988],
    "twn-sawara": [35.8902, 140.4979],
    "twn-atami-moa": [35.1091, 139.0751],
    "twn-inuyama": [35.3883, 136.9392],
    "twn-omihachiman": [35.1436, 136.0912],
    "twn-himeji-shosha": [34.8394, 134.6939]
  };

  function buildGoogleMapsKml() {
    const b = computeBudget();
    const list = b.approvedItems.length ? b.approvedItems : b.maybeItems;
    const byRegion = {};
    list.forEach(it => {
      const r = it.region || "Other";
      if (!byRegion[r]) byRegion[r] = [];
      byRegion[r].push(it);
    });
    const xmlEsc = s => String(s ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const folders = Object.entries(byRegion).map(([region, items]) => {
      const placemarks = items.map(it => {
        const c = ITEM_COORDS[it.id];
        if (!c) return "";
        const note = (state.itemNotes[it.id] || "").trim();
        const url = (it.links && it.links[0]) ? it.links[0].url : "";
        const desc = [
          it.subtitle,
          it.summary,
          `Est. (2 pax): ${fmt(it.costEur2)} (${it.localPrice || it.costLabel})`,
          it.dateAnchor ? `Dates: ${it.dateAnchor}` : "",
          note ? `Note: ${note}` : "",
          url ? `Link: ${url}` : ""
        ].filter(Boolean).join("\n");
        return `
      <Placemark>
        <name>${xmlEsc(it.title)}</name>
        <description>${xmlEsc(desc)}</description>
        <Point><coordinates>${c[1]},${c[0]},0</coordinates></Point>
      </Placemark>`;
      }).join("");
      return `
    <Folder>
      <name>${xmlEsc(region)}</name>${placemarks}
    </Folder>`;
    }).join("");
    return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Japan &amp; Seoul 2027 — Approved Pool</name>${folders}
  </Document>
</kml>`;
  }

  function renderExportModal() {
    const md = buildExportMarkdown();
    const b = computeBudget();
    document.getElementById("exportModalBody").innerHTML = `
      <p style="margin:0 0 10px;font-size:13.5px;color:var(--fg-secondary);">
        Use <strong>Copy Link with Picks</strong> to sync selections over WhatsApp/iMessage, <strong>Google Maps (.kml)</strong> to import all ${b.approvedItems.length} approved pins straight into <a href="https://mymaps.google.com" target="_blank" rel="noopener">Google My Maps</a> (appears in your Google Maps app under Saved → Maps), or copy the summary for Phase 2 scheduling.
      </p>
      <textarea id="exportMarkdownArea" readonly style="width:100%;min-height:200px;padding:9px;border:1px solid var(--border-strong);background:var(--surface);font-family:var(--font-mono);font-size:12px;">${esc(md)}</textarea>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn primary" id="copyShareUrlBtn">Copy Link with Picks</button>
          <button class="btn" id="downloadKmlBtn">Google Maps (.kml)</button>
          <button class="btn" id="copyExportBtn">Copy Summary</button>
          <button class="btn" id="downloadJsonBtn">JSON Backup</button>
        </div>
        <button class="btn danger" id="resetAllBtn">Reset Triage</button>
      </div>
    `;
  }

  function openModal(id) {
    closeMobileSidebar();
    if (id === "budgetModal") renderBudgetModal();
    if (id === "notesModal") renderNotesModal();
    if (id === "exportModal") renderExportModal();
    document.getElementById(id).classList.add("open");
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove("open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("mobile-open");
    document.getElementById("sidebarScrim").classList.remove("open");
  }

  function copyShareLink() {
    const url = buildShareUrl();
    navigator.clipboard?.writeText(url).then(
      () => toast("Copied shareable link with picks"),
      () => prompt("Copy link to share picks:", url)
    );
  }

  function renderAll() {
    renderChrome();
    renderSidebarNav();
    renderMain();
  }

  document.addEventListener("click", (e) => {
    if (e.target.id === "mobileMenuBtn") {
      document.getElementById("sidebar").classList.toggle("mobile-open");
      document.getElementById("sidebarScrim").classList.toggle("open");
      return;
    }
    if (e.target.id === "sidebarScrim") {
      closeMobileSidebar();
      return;
    }

    const navLink = e.target.closest("#sidebarNav a");
    if (navLink) {
      closeMobileSidebar();
      return;
    }

    if (e.target.id === "quickShareBtn" || e.target.id === "copyShareUrlBtn") {
      copyShareLink();
      return;
    }

    const cf = e.target.closest("[data-country-filter]");
    if (cf) {
      state.countryFilter = cf.dataset.countryFilter;
      if (state.countryFilter === "korea") state.regionFilter = "Seoul";
      else if (state.countryFilter === "japan" && state.regionFilter === "Seoul") state.regionFilter = "all";
      else if (state.countryFilter === "all") state.regionFilter = "all";
      saveState();
      renderMain();
      return;
    }

    const rf = e.target.closest("[data-region-filter]");
    if (rf) {
      state.regionFilter = rf.dataset.regionFilter;
      if (state.regionFilter === "Seoul") state.countryFilter = "korea";
      else if (state.regionFilter === "all") state.countryFilter = "all";
      else state.countryFilter = "japan";
      saveState();
      renderMain();
      return;
    }

    if (e.target.id === "clearFiltersBtn" || e.target.id === "clearFiltersBtnEmpty") {
      state.countryFilter = "all";
      state.regionFilter = "all";
      state.statusFilter = "all";
      state.search = "";
      saveState();
      renderMain();
      return;
    }

    const sf = e.target.closest("[data-status-filter]");
    if (sf) {
      state.statusFilter = sf.dataset.statusFilter;
      saveState();
      renderMain();
      return;
    }

    if (e.target.id === "jumpArchiveBtn" || e.target.id === "toastArchiveBtn") {
      closeMobileSidebar();
      document.getElementById("toast").classList.remove("show");
      document.getElementById("sec-archive")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (e.target.id === "toastUndoBtn") {
      if (lastDismissed) {
        const { id, prevStatus, title } = lastDismissed;
        state.statuses[id] = prevStatus || "undecided";
        lastDismissed = null;
        saveState();
        const y = window.scrollY;
        renderAll();
        window.scrollTo(0, y);
        toast(`Restored "${title}"`);
      }
      return;
    }

    const restoreBtn = e.target.closest("[data-restore-item]");
    if (restoreBtn) {
      const [id, targetStatus] = restoreBtn.dataset.restoreItem.split(":");
      const itemObj = allItems().find(i => i.id === id);
      state.statuses[id] = targetStatus;
      saveState();
      const y = window.scrollY;
      renderAll();
      window.scrollTo(0, y);
      toast(
        targetStatus === "approved"
          ? `Approved "${itemObj ? itemObj.title : "item"}"`
          : `Restored "${itemObj ? itemObj.title : "item"}"`
      );
      return;
    }

    const setSt = e.target.closest("[data-set-status]");
    if (setSt) {
      const [id, nextStatus] = setSt.dataset.setStatus.split(":");
      const cur = getStatus(id);
      const prevWasDismissed = cur === "dismissed";
      state.statuses[id] = cur === nextStatus ? "undecided" : nextStatus;
      const nowDismissed = state.statuses[id] === "dismissed";
      saveState();
      renderChrome();
      renderSidebarNav();
      updateMetricStrip();

      if (nowDismissed) {
        const itemObj = allItems().find(i => i.id === id);
        const title = itemObj ? itemObj.title : "Item";
        lastDismissed = { id, prevStatus: cur, title };
        toast(`"${title}" has been archived`, { undoId: id, duration: 6000 });
      } else if (prevWasDismissed) {
        const itemObj = allItems().find(i => i.id === id);
        toast(`Restored "${itemObj ? itemObj.title : "item"}"`);
      }

      if (prevWasDismissed !== nowDismissed || state.statusFilter !== "all") {
        const y = window.scrollY;
        renderMain();
        window.scrollTo(0, y);
      } else {
        const row = document.querySelector(`[data-card-id="${CSS.escape(id)}"]`);
        if (row) {
          const finalSt = state.statuses[id];
          row.className = `item-row status-${finalSt}`;
          row.querySelectorAll("[data-set-status]").forEach(btn => {
            const [, stKey] = btn.dataset.setStatus.split(":");
            btn.className = finalSt === stKey ? "active-" + stKey : "";
          });
        }
      }
      return;
    }

    const toggleNote = e.target.closest("[data-toggle-note]");
    if (toggleNote) {
      const box = document.getElementById("note-drawer-" + toggleNote.dataset.toggleNote);
      if (box) {
        box.classList.toggle("open");
        if (box.classList.contains("open")) box.querySelector("textarea")?.focus();
      }
      return;
    }

    const toggleDet = e.target.closest("[data-toggle-details]");
    if (toggleDet) {
      const panel = document.getElementById("details-" + toggleDet.dataset.toggleDetails);
      if (panel) {
        const isOpen = panel.classList.toggle("open");
        toggleDet.textContent = isOpen ? "− Hide details" : "+ Details";
      }
      return;
    }

    const routeCol = e.target.closest("[data-select-route]");
    if (routeCol) {
      state.flightRouteId = routeCol.dataset.selectRoute;
      saveState();
      renderAll();
      toast("Flight route updated");
      return;
    }

    const tierBtn = e.target.closest("[data-flight-tier]");
    if (tierBtn) {
      state.flightTier = tierBtn.dataset.flightTier;
      saveState();
      renderAll();
      return;
    }

    const nightBtn = e.target.closest("[data-night-delta]");
    if (nightBtn) {
      const [city, dStr] = nightBtn.dataset.nightDelta.split(":");
      const limits = { tokyo: [2, 10], kyoto: [2, 8], transit: [0, 2], seoul: [2, 5] };
      const [mn, mx] = limits[city];
      state.nights[city] = Math.min(mx, Math.max(mn, state.nights[city] + Number(dStr)));
      if (city === "transit" && state.nights.transit > 0 && state.hotels.transit === "htl-none") {
        state.hotels.transit = "htl-hikone";
      }
      saveState();
      renderAll();
      return;
    }

    const hotelRow = e.target.closest("[data-select-hotel]");
    if (hotelRow) {
      const [group, id] = hotelRow.dataset.selectHotel.split(":");
      state.hotels[group] = id;
      if (group === "transit") {
        if (id === "htl-none") state.nights.transit = 0;
        else if (state.nights.transit === 0) state.nights.transit = 1;
      }
      saveState();
      renderAll();
      toast("Hotel updated");
      return;
    }

    const openM = e.target.closest("[data-open-modal]");
    if (openM) {
      openModal(openM.dataset.openModal);
      return;
    }

    const closeM = e.target.closest("[data-close-modal]");
    if (closeM) {
      closeModal(closeM.dataset.closeModal);
      return;
    }

    if (e.target.classList.contains("modal-backdrop")) {
      e.target.classList.remove("open");
      return;
    }

    if (e.target.id === "btnEur" || e.target.id === "btnTry") {
      state.currency = e.target.id === "btnTry" ? "TRY" : "EUR";
      saveState();
      renderAll();
      return;
    }

    if (e.target.id === "copyExportBtn") {
      const text = document.getElementById("exportMarkdownArea").value;
      navigator.clipboard?.writeText(text).then(
        () => toast("Copied summary for chat"),
        () => {
          document.getElementById("exportMarkdownArea").select();
          document.execCommand("copy");
          toast("Copied summary");
        }
      );
      return;
    }

    if (e.target.id === "downloadKmlBtn") {
      const b = computeBudget();
      if (!b.approvedItems.length && !b.maybeItems.length) {
        toast("Approve at least one item first");
        return;
      }
      const kml = buildGoogleMapsKml();
      const blob = new Blob([kml], { type: "application/vnd.google-earth.kml+xml" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "japan-seoul-2027-google-maps.kml";
      a.click();
      toast(`Downloaded KML (${b.approvedItems.length || b.maybeItems.length} pins) — import at mymaps.google.com`);
      return;
    }

    if (e.target.id === "downloadJsonBtn") {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "japan-seoul-2027-pool.json";
      a.click();
      toast("Downloaded JSON backup");
      return;
    }

    if (e.target.id === "resetAllBtn") {
      if (confirm("Reset all Approved / Maybe / Dismissed selections?")) {
        state.statuses = {};
        saveState();
        renderAll();
        closeModal("exportModal");
        toast("Triage reset");
      }
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "poolSearch") {
      state.search = e.target.value;
      const pos = e.target.selectionStart;
      renderMain();
      const el = document.getElementById("poolSearch");
      if (el) {
        el.focus();
        el.setSelectionRange(pos, pos);
      }
      return;
    }

    if (e.target.dataset.noteInput) {
      const id = e.target.dataset.noteInput;
      state.itemNotes[id] = e.target.value;
      saveState();
      const btn = document.querySelector(`[data-toggle-note="${CSS.escape(id)}"]`);
      if (btn) {
        const has = e.target.value.trim().length > 0;
        btn.classList.toggle("has-note", has);
        btn.textContent = has ? "Note *" : "Note";
      }
      return;
    }

    if (e.target.id === "globalNotesArea") {
      state.globalNotes = e.target.value;
      saveState();
      return;
    }

    if (e.target.id === "dailyFoodSlider") {
      state.dailyFoodEur2 = Number(e.target.value);
      saveState();
      renderChrome();
      updateMetricStrip();
      renderBudgetModal();
      return;
    }

    if (e.target.id === "fxTryInput") {
      const v = parseFloat(e.target.value);
      if (v > 1) {
        state.tryRate = v;
        saveState();
        renderChrome();
        updateMetricStrip();
        renderBudgetModal();
      }
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "toggleMaybeBudget") {
      state.includeMaybeInBudget = e.target.checked;
      saveState();
      renderChrome();
      updateMetricStrip();
      renderBudgetModal();
    }
    if (e.target.id === "toggleDailyFood") {
      state.includeDailyFood = e.target.checked;
      saveState();
      renderChrome();
      updateMetricStrip();
      renderBudgetModal();
    }
  });

  document.getElementById("customIdeaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("ciTitle").value.trim();
    if (!title) return;
    const category = document.getElementById("ciCategory").value;
    const region = document.getElementById("ciRegion").value;
    const costEur2 = Number(document.getElementById("ciCost").value) || 0;
    const summary = document.getElementById("ciSummary").value.trim() || "Custom option added to pool.";
    const url = document.getElementById("ciUrl").value.trim();
    const id = "custom-" + Date.now();
    const fallbackImg = {
      Tokyo: "assets/shibuya-parco.jpg",
      Kyoto: "assets/pontocho.jpg",
      Osaka: "assets/osaka-castle.jpg",
      "Lake Biwa & Nagoya": "assets/azuchi-ruins.jpg",
      "Kamakura & Fuji": "assets/enoshima-fuji.jpg",
      "Day Trip (<=2h)": "assets/inuyama-castle.jpg",
      Seoul: "assets/seongsu.jpg"
    }[region] || "assets/nijo-castle.jpg";

    state.customItems.unshift({
      id,
      category,
      region,
      subtag: "CUSTOM OPTION",
      title,
      subtitle: `${region} · Added manually`,
      img: fallbackImg,
      costEur2,
      costLabel: `€${costEur2} est. for 2`,
      localPrice: `Custom (€${costEur2})`,
      summary,
      details: ["Manually added option."],
      links: url ? [{ label: "Reference", url }] : []
    });
    state.statuses[id] = "approved";
    saveState();
    e.target.reset();
    closeModal("addModal");
    renderAll();
    toast("Added custom option");
  });

  renderAll();
})();
