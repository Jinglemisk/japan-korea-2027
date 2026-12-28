(() => {
  const STORAGE_KEY = "jk2027_trip_workbench_v1";
  const DATA = window.TRIP_DATA;

  const DEFAULT_STATE = {
    currency: "EUR",
    tryRate: DATA.meta.fx.TRY,
    activeTab: "all",
    statusFilter: "all",
    regionFilter: "all",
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
    // Support opening a shared "#picks=..." link from WhatsApp/iMessage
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
        setTimeout(() => toast("Loaded shared picks & notes!"), 350);
      }
    } catch {}
    return base;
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

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Save failed", e);
    }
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
    if (cur === "TRY") {
      return "₺" + val.toLocaleString("en-US");
    }
    return "€" + val.toLocaleString("en-US");
  }

  function fmtCompact(eurAmount) {
    if (state.currency === "TRY") {
      const tl = eurAmount * state.tryRate;
      if (tl >= 1000) return "₺" + (tl / 1000).toFixed(1) + "k";
      return "₺" + Math.round(tl);
    }
    return "€" + Math.round(eurAmount).toLocaleString("en-US");
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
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

    const includedItems = state.includeMaybeInBudget
      ? [...approvedItems, ...maybeItems]
      : approvedItems;
    const activitiesCost = includedItems.reduce((s, it) => s + (Number(it.costEur2) || 0), 0);

    const dailyDays = Math.max(totalNights + 1, 1);
    const dailyFoodCost = state.includeDailyFood ? state.dailyFoodEur2 * dailyDays : 0;

    const total = flightCost + hotelsCost + transitCost + activitiesCost + dailyFoodCost;

    return {
      route,
      flightCost,
      hotelBreakdown,
      hotelsCost,
      totalNights,
      koreaPct,
      transitCost,
      approvedItems,
      maybeItems,
      dismissedItems,
      includedItems,
      activitiesCost,
      dailyDays,
      dailyFoodCost,
      total
    };
  }

  function renderHeader() {
    const b = computeBudget();
    document.getElementById("btnEur").classList.toggle("active", state.currency === "EUR");
    document.getElementById("btnTry").classList.toggle("active", state.currency === "TRY");
    document.getElementById("budgetPillVal").textContent = fmt(b.total);
    document.getElementById("budgetPillMeta").textContent =
      `2 pax · ${b.approvedItems.length} approved`;

    const bottomCount = document.getElementById("bottomApprovedCount");
    if (bottomCount) bottomCount.textContent = b.approvedItems.length;
  }

  function renderNav() {
    const items = allItems();
    const tabs = [
      { id: "all", label: "All Pool", icon: "✦", count: items.length },
      { id: "overview", label: "2027 Alerts", icon: "⚡", count: DATA.alerts.length },
      { id: "logistics", label: "Flights & Hotels", icon: "✈️", count: `${state.nights.seoul}/${computeBudget().totalNights}nt KR` },
      ...DATA.categories.map(c => {
        const catItems = items.filter(i => i.category === c.id);
        const app = catItems.filter(i => getStatus(i.id) === "approved").length;
        return {
          id: c.id,
          label: c.label,
          icon: c.icon,
          count: app > 0 ? `${app}/${catItems.length}` : `${catItems.length}`
        };
      })
    ];

    const wrap = document.getElementById("navRibbon");
    wrap.innerHTML = tabs.map(t => `
      <button class="nav-tab ${state.activeTab === t.id ? "active" : ""}" data-tab="${t.id}">
        <span>${t.icon}</span>
        <span>${esc(t.label)}</span>
        <span class="nav-count num">${esc(t.count)}</span>
      </button>
    `).join("");
  }

  function renderOverviewSection() {
    const b = computeBudget();
    const undecidedCount = allItems().length - b.approvedItems.length - b.maybeItems.length - b.dismissedItems.length;
    const koreaWarn = b.koreaPct > 25;

    return `
      <section class="hero">
        <div class="hero-top">
          <div>
            <h1>Phase 1 · Build Your Approved Pool</h1>
            <p>
              Tap <strong>✓ Approve</strong>, <strong>? Maybe</strong>, or <strong>✕ Dismiss</strong> on every option below, jot notes on cards, and pick your preferred flight route &amp; hotels.
              Your dynamic budget updates live. Once your set feels right, hit <strong>Export Pool</strong> and we'll slot everything into optimal dates for <strong>27 Feb – 13 Mar 2027</strong>.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-outline" data-open-modal="budgetModal">Budget Details (${fmtCompact(b.total)})</button>
            <button class="btn-solid" data-tab-jump="logistics">Configure Flights &amp; Hotels →</button>
          </div>
        </div>
        <div class="stats-strip">
          <span class="stat-chip approved num">✓ ${b.approvedItems.length} Approved</span>
          <span class="stat-chip maybe num">? ${b.maybeItems.length} Maybe</span>
          <span class="stat-chip num">○ ${undecidedCount} Undecided</span>
          <span class="stat-chip num">✕ ${b.dismissedItems.length} Dismissed</span>
          <span class="stat-chip ${koreaWarn ? "warn" : ""} num">🇰🇷 Seoul: ${state.nights.seoul}/${b.totalNights} nights (${b.koreaPct}%${koreaWarn ? " · over 25% cap!" : " · within 20–25%"})</span>
          <span class="stat-chip num">FX: €1 = ₺${state.tryRate.toFixed(2)} · ¥173 · ₩1,428</span>
        </div>
      </section>

      <div class="section-head">
        <h2>2027 Trip-Saver Alerts &amp; Date Anchors</h2>
        <span>Verified across 7 research tracks</span>
      </div>
      <div class="alerts-grid">
        ${DATA.alerts.map(a => `
          <div class="alert-card ${a.severity}">
            <div class="alert-tag">${esc(a.tag)}</div>
            <h3 class="alert-title">${esc(a.title)}</h3>
            <p class="alert-body">${esc(a.body)}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderLogisticsSection() {
    const b = computeBudget();
    const koreaWarn = b.koreaPct > 25;
    const nightsTotalOk = b.totalNights === 14;

    const renderHotelGroup = (key, title, nightsCount) => `
      <div class="section-head">
        <h2>${title}</h2>
        <span class="num">${nightsCount} night${nightsCount === 1 ? "" : "s"} selected · Click to select</span>
      </div>
      <div class="hotel-grid">
        ${DATA.hotels[key].map(h => {
          const sel = state.hotels[key] === h.id;
          return `
            <div class="hotel-card ${sel ? "selected" : ""}" data-select-hotel="${key}:${h.id}">
              <img src="${esc(h.img)}" alt="${esc(h.name)}" loading="lazy" />
              <div class="hotel-body">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                  <strong style="font-size:14px;line-height:1.25;">${esc(h.name)}</strong>
                  <span class="radio-dot"></span>
                </div>
                <div style="font-size:11.5px;color:var(--ink-soft);">${esc(h.area)}</div>
                <div style="font-size:12.5px;color:var(--ink-muted);margin:4px 0 6px;flex:1;">${esc(h.why)}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:6px;font-size:12px;">
                  <strong class="num">${h.priceNight === 0 ? "€0" : fmt(h.priceNight) + "/nt"}</strong>
                  ${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Official ↗</a>` : `<span style="color:var(--ink-soft)">Day-trip base</span>`}
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    return `
      <div class="section-head" style="margin-top:4px;">
        <h2>1. Istanbul (IST) Flight Routing Comparison</h2>
        <span class="num">2 Adults · Economy · Click a route to update live budget</span>
      </div>
      <div class="toolbar" style="margin-bottom:12px;">
        <div class="filter-group">
          <span style="font-size:12.5px;color:var(--ink-muted);font-weight:600;">Fare Estimate Tier:</span>
          ${["low", "mid", "high"].map(t => `
            <button class="pill-btn ${state.flightTier === t ? "active" : ""}" data-flight-tier="${t}">
              ${t === "low" ? "Low Promo" : t === "mid" ? "Mid Ballpark (Rec.)" : "High Peak"}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="planner-grid">
        ${DATA.flightRoutes.map(r => {
          const sel = state.flightRouteId === r.id;
          const activePrice = state.flightTier === "low" ? r.costLow : state.flightTier === "high" ? r.costHigh : r.costMid;
          return `
            <div class="choice-card ${sel ? "selected" : ""}" data-select-route="${r.id}">
              <div class="choice-head">
                <div>
                  <span style="display:inline-block;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:${r.id === "route-b" ? "var(--sage)" : "var(--slate)"};margin-bottom:3px;">${esc(r.badge)}</span>
                  <div style="font-weight:700;font-size:15px;line-height:1.25;">${esc(r.name)}</div>
                </div>
                <span class="radio-dot"></span>
              </div>
              <div style="font-size:12.5px;font-weight:600;color:var(--ink);background:var(--surface-alt);padding:7px 9px;border-radius:8px;">
                ${esc(r.routing)}
              </div>
              <div style="font-size:12px;color:var(--ink-soft);">${esc(r.carriers)}</div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;padding:6px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);">
                <strong class="num" style="font-size:17px;">${fmt(activePrice)}</strong>
                <span class="num" style="font-size:11.5px;color:var(--ink-soft);">Range: ${fmt(r.costLow)} – ${fmt(r.costHigh)}</span>
              </div>
              <ul class="choice-list">
                ${r.pros.map(p => `<li><strong style="color:var(--sage);">+</strong> ${esc(p)}</li>`).join("")}
                ${r.cons.map(c => `<li><strong style="color:var(--vermilion);">−</strong> ${esc(c)}</li>`).join("")}
              </ul>
            </div>
          `;
        }).join("")}
      </div>

      <div class="nights-box">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
          <div>
            <strong style="font-size:15px;">2. Night Split Allocator (Target: 14 Nights · Seoul ≤ 25%)</strong>
            <div style="font-size:12.5px;color:var(--ink-muted);">Adjust how many nights to sleep in each base — hotels &amp; budget recalculate instantly.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="stat-chip ${nightsTotalOk ? "approved" : "maybe"} num">Total: ${b.totalNights} / 14 nights</span>
            <span class="stat-chip ${koreaWarn ? "warn" : "approved"} num">Seoul Share: ${b.koreaPct}%</span>
          </div>
        </div>
        <div class="nights-controls">
          ${[
            { key: "tokyo", label: "Tokyo", min: 2, max: 10 },
            { key: "kyoto", label: "Kyoto", min: 2, max: 8 },
            { key: "transit", label: "Transit Night (0–2)", min: 0, max: 2 },
            { key: "seoul", label: "Seoul (Max 3–4)", min: 2, max: 5 }
          ].map(n => `
            <div class="night-stepper">
              <div>
                <div style="font-weight:600;font-size:13.5px;">${n.label}</div>
                <div style="font-size:11.5px;color:var(--ink-soft);" class="num">${state.nights[n.key]} night${state.nights[n.key] === 1 ? "" : "s"}</div>
              </div>
              <div class="stepper-btns">
                <button data-night-delta="${n.key}:-1" aria-label="Decrease ${n.label}">−</button>
                <strong class="num" style="min-width:18px;text-align:center;">${state.nights[n.key]}</strong>
                <button data-night-delta="${n.key}:1" aria-label="Increase ${n.label}">+</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      ${renderHotelGroup("tokyo", "3A. Tokyo Mid-Range Boutique Hotels", state.nights.tokyo)}
      ${renderHotelGroup("kyoto", "3B. Kyoto Mid-Range Boutique Hotels", state.nights.kyoto)}
      ${renderHotelGroup("transit", "3C. Optional 1-Night Transit Stop / Onsen Ryokan", state.hotels.transit === "htl-none" ? 0 : state.nights.transit)}
      ${renderHotelGroup("seoul", "3D. Seoul Mid-Range Boutique Hotels", state.nights.seoul)}

      <div class="compare-box">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;font-family:var(--font-serif);font-size:20px;">4. Domestic Rail &amp; Airport Transit (Skip the JR Pass!)</h3>
          <strong class="num">${fmt(DATA.transitBaseline.costFor2)} for 2 pax</strong>
        </div>
        <p style="font-size:13px;color:var(--sage);font-weight:600;margin:6px 0 10px;">
          ✓ ${esc(DATA.transitBaseline.jrPassComparison)}
        </p>
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead><tr><th>Leg / Pass</th><th>Local Reference</th><th style="text-align:right;">2 Adults Est.</th></tr></thead>
            <tbody>
              ${DATA.transitBaseline.items.map(t => `
                <tr>
                  <td>${esc(t.label)}</td>
                  <td style="color:var(--ink-soft);">${esc(t.local)}</td>
                  <td style="text-align:right;" class="num"><strong>${fmt(t.eur2)}</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderKaisekiComparison() {
    const k = DATA.comparisons.kaiseki;
    return `
      <div class="compare-box">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--vermilion);">Requested Deep-Dive</div>
            <h3 style="margin:2px 0 4px;font-family:var(--font-serif);font-size:22px;">${esc(k.title)}</h3>
            <div style="font-size:13px;color:var(--ink-muted);">${esc(k.subtitle)}</div>
          </div>
        </div>
        <p style="margin:10px 0 0;padding:10px 12px;background:var(--sage-soft);border-radius:8px;font-size:13px;color:#1D4A36;">
          <strong>Verdict:</strong> ${esc(k.verdict)}
        </p>
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr><th>Dimension</th><th>Kikunoi Honten (Higashiyama)</th><th>Kyoto Kitcho (Arashiyama)</th></tr>
            </thead>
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
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);margin-top:12px;">
          What Are "Reservation My Concierge" vs. "Reservation TableAll"?
        </div>
        <div class="platform-grid">
          ${k.platforms.map(p => `
            <div class="platform-card">
              <div style="font-size:10.5px;font-weight:700;color:var(--slate);text-transform:uppercase;">${esc(p.badge)}</div>
              <div style="font-weight:700;margin:2px 0 5px;">${esc(p.name)}</div>
              <div><strong>Fee:</strong> ${esc(p.fee)}</div>
              <div style="margin-top:4px;"><strong>Cancel:</strong> ${esc(p.cancel)}</div>
              <div style="margin-top:4px;color:var(--ink-muted);">${esc(p.how)}</div>
              <div style="margin-top:6px;"><a href="${esc(p.url)}" target="_blank" rel="noopener">Open Platform ↗</a></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderCard(item) {
    const st = getStatus(item.id);
    const note = state.itemNotes[item.id] || "";
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title + " " + item.region)}`;

    return `
      <article class="card status-${st}" data-card-id="${esc(item.id)}">
        <div class="card-media">
          <img src="${esc(item.img || "assets/nijo-castle.jpg")}" alt="${esc(item.title)}" loading="lazy" />
          <div class="media-badges">
            <span class="badge badge-dark">${esc(item.region)}</span>
            ${item.urgency ? `<span class="badge badge-vermilion">⚡ ${esc(item.urgency)}</span>` : ""}
          </div>
          ${item.dateAnchor ? `<div class="media-date">📅 ${esc(item.dateAnchor)}</div>` : ""}
        </div>

        <div class="card-body">
          <div class="card-kicker">${esc(item.subtag || item.category)}</div>
          <h3 class="card-title">${esc(item.title)}</h3>
          <div class="card-sub">${esc(item.subtitle)}</div>
          <p class="card-summary">${esc(item.summary)}</p>

          <div class="card-price-row">
            <div>
              <span class="price-main num">${fmt(item.costEur2)}</span>
              <span style="font-size:11.5px;color:var(--ink-soft);"> est. / 2 pax</span>
            </div>
            <div class="price-sub">${esc(item.localPrice || item.costLabel)}</div>
          </div>

          <div class="card-actions">
            <button class="triage-btn ${st === "approved" ? "active-approved" : ""}" data-set-status="${esc(item.id)}:approved">✓ Approve</button>
            <button class="triage-btn ${st === "maybe" ? "active-maybe" : ""}" data-set-status="${esc(item.id)}:maybe">? Maybe</button>
            <button class="triage-btn ${st === "dismissed" ? "active-dismissed" : ""}" data-set-status="${esc(item.id)}:dismissed">✕ Dismiss</button>
            <button class="note-btn ${note.trim() ? "has-note" : ""}" data-toggle-note="${esc(item.id)}" title="Add or edit personal note">📝</button>
          </div>

          <div class="note-drawer ${note.trim() ? "open" : ""}" id="note-drawer-${esc(item.id)}">
            <textarea
              data-note-input="${esc(item.id)}"
              placeholder="Note for your wife or for Phase 2 scheduling (e.g. 'prefer matinee', 'skip if tired')..."
            >${esc(note)}</textarea>
          </div>

          <div class="card-footer-links">
            <button class="details-toggle" data-toggle-details="${esc(item.id)}">
              <span>Details &amp; Tips</span> <span class="chev">▾</span>
            </button>
            <div class="quick-links">
              ${(item.links || []).slice(0, 2).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
              <a href="${esc(mapsUrl)}" target="_blank" rel="noopener">Maps ↗</a>
            </div>
          </div>

          <div class="details-panel" id="details-${esc(item.id)}">
            <div style="font-size:12px;font-weight:600;color:var(--ink);margin-bottom:5px;">Price Range: ${esc(item.costLabel)}</div>
            <ul>
              ${(item.details || []).map(d => `<li>${esc(d)}</li>`).join("")}
            </ul>
            ${(item.links || []).length > 2 ? `
              <div style="margin-top:8px;display:flex;gap:10px;flex-wrap:wrap;">
                ${item.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}
              </div>
            ` : ""}
          </div>
        </div>
      </article>
    `;
  }

  function renderPoolToolbar(showRegionFilter) {
    const regions = ["all", "Tokyo", "Kyoto", "Lake Biwa & Nagoya", "Kamakura & Fuji", "Seoul"];
    const statuses = [
      { id: "all", label: "All" },
      { id: "approved", label: "✓ Approved" },
      { id: "maybe", label: "? Maybe" },
      { id: "undecided", label: "○ Undecided" },
      { id: "dismissed", label: "✕ Dismissed" }
    ];

    return `
      <div class="toolbar">
        <div class="filter-group">
          ${statuses.map(s => `
            <button class="pill-btn ${state.statusFilter === s.id ? "active" : ""}" data-status-filter="${s.id}">${s.label}</button>
          `).join("")}
        </div>
        <div class="search-box">
          <span class="search-icon">⌕</span>
          <input type="search" id="poolSearch" value="${esc(state.search)}" placeholder="Search Mahler, Azuchi, vinyl, K-BBQ..." />
        </div>
      </div>
      ${showRegionFilter ? `
        <div class="filter-group" style="margin-bottom:16px;">
          ${regions.map(r => `
            <button class="pill-btn ${state.regionFilter === r ? "active" : ""}" data-region-filter="${esc(r)}">
              ${r === "all" ? "All Regions" : esc(r)}
            </button>
          `).join("")}
        </div>
      ` : ""}
    `;
  }

  function filterItems(list) {
    const q = state.search.trim().toLowerCase();
    return list.filter(it => {
      const st = getStatus(it.id);
      if (state.statusFilter !== "all" && st !== state.statusFilter) return false;
      if (state.activeTab === "all" && state.regionFilter !== "all" && it.region !== state.regionFilter) return false;
      if (q) {
        const hay = [it.title, it.subtitle, it.summary, it.subtag, it.region, it.dateAnchor, ...(it.details || [])]
          .join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderMain() {
    const root = document.getElementById("mainContent");
    const tab = state.activeTab;

    if (tab === "overview") {
      root.innerHTML = renderOverviewSection() + `
        <div class="section-head">
          <h2>Jump Into Any Research Track</h2>
          <span>Approve, Maybe, or Dismiss before locking dates</span>
        </div>
        <div class="planner-grid">
          ${DATA.categories.map(c => {
            const items = allItems().filter(i => i.category === c.id);
            const app = items.filter(i => getStatus(i.id) === "approved").length;
            return `
              <div class="choice-card" data-tab-jump="${c.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:16px;">${c.icon} ${esc(c.label)}</strong>
                  <span class="stat-chip ${app > 0 ? "approved" : ""} num">${app}/${items.length} approved</span>
                </div>
                <div style="font-size:12.5px;color:var(--ink-muted);">
                  ${items.slice(0, 3).map(i => esc(i.title.split(":")[0])).join(" · ")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      return;
    }

    if (tab === "logistics") {
      root.innerHTML = renderLogisticsSection();
      return;
    }

    let html = "";
    if (tab === "all") {
      html += renderOverviewSection();
      html += renderPoolToolbar(true);
      const filtered = filterItems(allItems());
      if (filtered.length === 0) {
        html += `<div class="hero" style="text-align:center;"><p style="margin:0 auto;">No items match your current filter. Try clearing the search or switching status filter.</p></div>`;
      } else {
        DATA.categories.forEach(c => {
          const group = filtered.filter(i => i.category === c.id);
          if (!group.length) return;
          html += `
            <div class="section-head">
              <h2>${c.icon} ${esc(c.label)}</h2>
              <span class="num">${group.length} option${group.length === 1 ? "" : "s"}</span>
            </div>
            <div class="cards-grid">${group.map(renderCard).join("")}</div>
          `;
        });
      }
      root.innerHTML = html;
      return;
    }

    // Specific Category Tab
    const cat = DATA.categories.find(c => c.id === tab);
    const catItems = filterItems(allItems().filter(i => i.category === tab));

    html += `
      <div class="section-head" style="margin-top:4px;">
        <h2>${cat.icon} ${esc(cat.label)}</h2>
        <span class="num">${catItems.length} shown</span>
      </div>
    `;

    if (tab === "classical") {
      html += `<div class="info-banner"><strong>🎻 Composer Scan &amp; Gavriil Popov Check:</strong> ${esc(DATA.comparisons.popovNote)}</div>`;
    }
    if (tab === "dining") {
      html += renderKaisekiComparison();
    }

    html += renderPoolToolbar(false);

    if (catItems.length === 0) {
      html += `<div class="hero" style="text-align:center;"><p style="margin:0 auto;">No options in this category match the active filter.</p></div>`;
    } else {
      html += `<div class="cards-grid">${catItems.map(renderCard).join("")}</div>`;
    }

    root.innerHTML = html;
  }

  function renderBudgetModal() {
    const b = computeBudget();
    const otherCur = state.currency === "EUR" ? "TRY" : "EUR";
    const body = document.getElementById("budgetModalBody");

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 12px;background:var(--surface-alt);border-radius:10px;margin-bottom:14px;">
        <div>
          <div style="font-size:11.5px;color:var(--ink-soft);">Live Estimate (2 Adults · ${b.totalNights} Nights)</div>
          <div style="font-size:24px;font-weight:700;" class="num">${fmt(b.total)}</div>
          <div style="font-size:12.5px;color:var(--ink-muted);" class="num">≈ ${fmt(b.total, otherCur)} (${DATA.meta.fx.updated})</div>
        </div>
        <div style="text-align:right;font-size:12px;">
          <label style="display:block;color:var(--ink-muted);margin-bottom:3px;">1 EUR → TRY rate</label>
          <input id="fxTryInput" type="number" step="0.1" value="${state.tryRate}" style="width:86px;padding:5px 8px;border:1px solid var(--border-strong);border-radius:7px;font-weight:600;text-align:right;" />
        </div>
      </div>

      <div class="budget-row">
        <div>
          <strong>Flights (${esc(b.route.name.split("·")[0].trim())})</strong>
          <div class="budget-sub">${esc(b.route.routing)} (${state.flightTier} tier)</div>
        </div>
        <strong class="num">${fmt(b.flightCost)}</strong>
      </div>

      <div class="budget-row">
        <div>
          <strong>Hotels (${b.totalNights} nights total · Seoul ${b.koreaPct}%)</strong>
          <div class="budget-sub">
            ${b.hotelBreakdown.filter(x => x.nights > 0).map(x => `${x.city}: ${x.hotel.name} (${x.nights}nt × ${fmt(x.hotel.priceNight)})`).join("<br>")}
          </div>
        </div>
        <strong class="num">${fmt(b.hotelsCost)}</strong>
      </div>

      <div class="budget-row">
        <div>
          <strong>Intercity &amp; Airport Rail</strong>
          <div class="budget-sub">SmartEX Nozomi + Haruka + AREX + Day trips (skips JR Pass!)</div>
        </div>
        <strong class="num">${fmt(b.transitCost)}</strong>
      </div>

      <div class="budget-row">
        <div style="flex:1;">
          <strong>Approved Pool Items (${b.includedItems.length})</strong>
          <div class="budget-sub" style="margin-top:4px;">
            ${b.includedItems.length === 0
              ? "None approved yet — tap ✓ Approve on cards to build your pool!"
              : b.includedItems.map(it => `• ${esc(it.title)} (${fmt(it.costEur2)})`).join("<br>")}
          </div>
          <label style="display:inline-flex;align-items:center;gap:6px;margin-top:7px;font-size:12px;color:var(--ink-muted);cursor:pointer;">
            <input type="checkbox" id="toggleMaybeBudget" ${state.includeMaybeInBudget ? "checked" : ""} />
            Also include ${b.maybeItems.length} "? Maybe" item(s)
          </label>
        </div>
        <strong class="num">${fmt(b.activitiesCost)}</strong>
      </div>

      <div class="budget-row">
        <div style="flex:1;">
          <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;cursor:pointer;">
            <input type="checkbox" id="toggleDailyFood" ${state.includeDailyFood ? "checked" : ""} />
            Daily Casual Food, Coffee &amp; Local Buffer
          </label>
          <div class="budget-sub" style="margin-top:4px;">
            ${b.dailyDays} days × <strong class="num">${fmt(state.dailyFoodEur2)}</strong>/day for 2 adults
            <input type="range" id="dailyFoodSlider" min="60" max="200" step="10" value="${state.dailyFoodEur2}" style="width:100%;margin-top:6px;" ${state.includeDailyFood ? "" : "disabled"} />
          </div>
        </div>
        <strong class="num">${fmt(b.dailyFoodCost)}</strong>
      </div>

      <div class="budget-row total">
        <div>Estimated Grand Total (2 Adults)</div>
        <div style="text-align:right;" class="num">
          <div>${fmt(b.total)}</div>
          <div style="font-size:12.5px;font-weight:500;color:var(--ink-muted);">${fmt(b.total, otherCur)}</div>
        </div>
      </div>

      <div style="margin-top:14px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <button class="btn-outline" data-close-and-tab="logistics">Edit Flights &amp; Hotels</button>
        <button class="btn-solid" data-close-modal="budgetModal">Done</button>
      </div>
    `;
  }

  function renderNotesModal() {
    const noted = allItems().filter(it => (state.itemNotes[it.id] || "").trim().length > 0);
    document.getElementById("notesModalBody").innerHTML = `
      <div class="form-field">
        <label>Global Trip Scratchpad (questions, vibe tweaks, wife's wishes, things to ask Antigravity)</label>
        <textarea id="globalNotesArea" style="min-height:110px;" placeholder="e.g., We definitely want Mahler 1 in Tokyo AND Kikunoi Honten lunch; prefer fewer hotel switches...">${esc(state.globalNotes)}</textarea>
      </div>
      <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);margin:14px 0 8px;">
        Per-Item Card Notes (${noted.length})
      </div>
      ${noted.length === 0
        ? `<p style="font-size:13px;color:var(--ink-soft);">No per-card notes yet. Click 📝 on any card to attach thoughts.</p>`
        : noted.map(it => `
          <div style="padding:9px 11px;border:1px solid var(--border);border-radius:9px;margin-bottom:8px;background:var(--surface-alt);">
            <div style="font-weight:700;font-size:13px;">${esc(it.title)} <span style="font-weight:500;color:var(--ink-soft);">(${getStatus(it.id)})</span></div>
            <div style="font-size:12.5px;color:var(--ink-muted);margin-top:3px;white-space:pre-wrap;">${esc(state.itemNotes[it.id])}</div>
          </div>
        `).join("")}
    `;
  }

  function buildExportMarkdown() {
    const b = computeBudget();
    const lines = [
      `# Japan & Seoul Trip Pool — Approved Decisions (27 Feb – 13 Mar 2027)`,
      ``,
      `## Logistics & Budget Snapshot (2 Adults)`,
      `- **Flight Route:** ${b.route.name} (${b.route.routing})`,
      `- **Night Split:** Tokyo ${state.nights.tokyo}nt · Kyoto ${state.nights.kyoto}nt · Transit ${state.hotels.transit === "htl-none" ? 0 : state.nights.transit}nt · Seoul ${state.nights.seoul}nt (${b.koreaPct}% Korea)`,
      `- **Hotels:** ${b.hotelBreakdown.filter(x => x.nights > 0).map(x => `${x.city}: ${x.hotel.name}`).join(" | ")}`,
      `- **Dynamic Estimate:** €${Math.round(b.total).toLocaleString("en-US")} (≈ ₺${Math.round(b.total * state.tryRate).toLocaleString("en-US")})`,
      ``
    ];

    const addGroup = (title, list) => {
      lines.push(`## ${title} (${list.length})`);
      if (!list.length) {
        lines.push(`- *(None)*`);
      } else {
        list.forEach(it => {
          const note = (state.itemNotes[it.id] || "").trim();
          lines.push(`- **${it.title}** [${it.region}]${it.dateAnchor ? ` — *${it.dateAnchor}*` : ""}${note ? ` — Note: "${note}"` : ""}`);
        });
      }
      lines.push(``);
    };

    addGroup("✓ APPROVED POOL", b.approvedItems);
    addGroup("? MAYBE / SHORTLIST", b.maybeItems);
    addGroup("✕ DISMISSED", b.dismissedItems);

    if (state.globalNotes.trim()) {
      lines.push(`## Global Notes`);
      lines.push(state.globalNotes.trim());
    }
    return lines.join("\n");
  }

  function renderExportModal() {
    const md = buildExportMarkdown();
    const b = computeBudget();
    document.getElementById("exportModalBody").innerHTML = `
      <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-muted);">
        Copy this summary and paste it back into our chat whenever you're ready for <strong>Phase 2 (Optimal Date Ordering)</strong> — or download a JSON backup.
      </p>
      <div class="stats-strip" style="margin:0 0 12px;">
        <span class="stat-chip approved num">✓ ${b.approvedItems.length} Approved</span>
        <span class="stat-chip maybe num">? ${b.maybeItems.length} Maybe</span>
        <span class="stat-chip num">✕ ${b.dismissedItems.length} Dismissed</span>
      </div>
      <textarea id="exportMarkdownArea" readonly style="width:100%;min-height:220px;padding:10px;border-radius:10px;border:1px solid var(--border-strong);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:var(--surface-alt);">${esc(md)}</textarea>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-solid" id="copyShareUrlBtn">🔗 Copy Link with Picks</button>
          <button class="btn-outline" id="copyExportBtn">📋 Copy Summary for Chat</button>
          <button class="btn-outline" id="downloadJsonBtn">⬇ Backup JSON</button>
        </div>
        <button class="btn-outline" id="resetAllBtn" style="color:var(--vermilion);border-color:#E7B8B0;">Reset Triage</button>
      </div>
    `;
  }

  function openModal(id) {
    if (id === "budgetModal") renderBudgetModal();
    if (id === "notesModal") renderNotesModal();
    if (id === "exportModal") renderExportModal();
    document.getElementById(id).classList.add("open");
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove("open");
  }

  function renderAll() {
    renderHeader();
    renderNav();
    renderMain();
  }

  // Global Event Delegation
  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      state.activeTab = tabBtn.dataset.tab;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const tabJump = e.target.closest("[data-tab-jump]");
    if (tabJump) {
      state.activeTab = tabJump.dataset.tabJump;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const closeAndTab = e.target.closest("[data-close-and-tab]");
    if (closeAndTab) {
      closeModal("budgetModal");
      state.activeTab = closeAndTab.dataset.closeAndTab;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const sf = e.target.closest("[data-status-filter]");
    if (sf) {
      state.statusFilter = sf.dataset.statusFilter;
      saveState();
      renderMain();
      return;
    }

    const rf = e.target.closest("[data-region-filter]");
    if (rf) {
      state.regionFilter = rf.dataset.regionFilter;
      saveState();
      renderMain();
      return;
    }

    const setSt = e.target.closest("[data-set-status]");
    if (setSt) {
      const [id, nextStatus] = setSt.dataset.setStatus.split(":");
      const current = getStatus(id);
      state.statuses[id] = current === nextStatus ? "undecided" : nextStatus;
      saveState();
      renderHeader();
      renderNav();
      // Update card in place cleanly without losing scroll or open accordions
      const card = document.querySelector(`[data-card-id="${CSS.escape(id)}"]`);
      if (card) {
        const finalSt = state.statuses[id];
        card.className = `card status-${finalSt}`;
        card.querySelectorAll("[data-set-status]").forEach(btn => {
          const [, stKey] = btn.dataset.setStatus.split(":");
          btn.className = `triage-btn ${finalSt === stKey ? "active-" + stKey : ""}`;
        });
      }
      if (state.statusFilter !== "all") renderMain();
      toast(
        state.statuses[id] === "approved" ? "✓ Added to Approved Pool" :
        state.statuses[id] === "maybe" ? "? Marked as Maybe" :
        state.statuses[id] === "dismissed" ? "✕ Dismissed" : "Cleared status"
      );
      return;
    }

    const toggleNote = e.target.closest("[data-toggle-note]");
    if (toggleNote) {
      const drawer = document.getElementById("note-drawer-" + toggleNote.dataset.toggleNote);
      if (drawer) {
        drawer.classList.toggle("open");
        if (drawer.classList.contains("open")) drawer.querySelector("textarea")?.focus();
      }
      return;
    }

    const toggleDet = e.target.closest("[data-toggle-details]");
    if (toggleDet) {
      const panel = document.getElementById("details-" + toggleDet.dataset.toggleDetails);
      if (panel) {
        const isOpen = panel.classList.toggle("open");
        const chev = toggleDet.querySelector(".chev");
        if (chev) chev.textContent = isOpen ? "▴" : "▾";
      }
      return;
    }

    const routeCard = e.target.closest("[data-select-route]");
    if (routeCard) {
      state.flightRouteId = routeCard.dataset.selectRoute;
      saveState();
      renderHeader();
      renderMain();
      toast("Flight routing updated");
      return;
    }

    const tierBtn = e.target.closest("[data-flight-tier]");
    if (tierBtn) {
      state.flightTier = tierBtn.dataset.flightTier;
      saveState();
      renderHeader();
      renderMain();
      return;
    }

    const nightBtn = e.target.closest("[data-night-delta]");
    if (nightBtn) {
      const [city, dStr] = nightBtn.dataset.nightDelta.split(":");
      const delta = Number(dStr);
      const limits = { tokyo: [2, 10], kyoto: [2, 8], transit: [0, 2], seoul: [2, 5] };
      const [mn, mx] = limits[city];
      state.nights[city] = Math.min(mx, Math.max(mn, state.nights[city] + delta));
      if (city === "transit" && state.nights.transit > 0 && state.hotels.transit === "htl-none") {
        state.hotels.transit = "htl-hikone";
      }
      saveState();
      renderHeader();
      renderNav();
      renderMain();
      return;
    }

    const hotelCard = e.target.closest("[data-select-hotel]");
    if (hotelCard) {
      const [group, id] = hotelCard.dataset.selectHotel.split(":");
      state.hotels[group] = id;
      if (group === "transit") {
        if (id === "htl-none") state.nights.transit = 0;
        else if (state.nights.transit === 0) state.nights.transit = 1;
      }
      saveState();
      renderHeader();
      renderNav();
      renderMain();
      toast("Hotel selection updated");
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

    if (e.target.id === "copyShareUrlBtn") {
      const shareUrl = buildShareUrl();
      navigator.clipboard?.writeText(shareUrl).then(
        () => toast("Copied shareable link with your picks & notes!"),
        () => {
          prompt("Copy this link to share your picks:", shareUrl);
        }
      );
      return;
    }

    if (e.target.id === "copyExportBtn") {
      const text = document.getElementById("exportMarkdownArea").value;
      navigator.clipboard?.writeText(text).then(
        () => toast("Copied summary! Paste it in chat for Phase 2"),
        () => {
          document.getElementById("exportMarkdownArea").select();
          document.execCommand("copy");
          toast("Copied summary!");
        }
      );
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
      if (confirm("Reset all Approved/Maybe/Dismissed selections?")) {
        state.statuses = {};
        saveState();
        renderAll();
        closeModal("exportModal");
        toast("Selections reset");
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
      if (btn) btn.classList.toggle("has-note", e.target.value.trim().length > 0);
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
      renderHeader();
      renderBudgetModal();
      return;
    }

    if (e.target.id === "fxTryInput") {
      const v = parseFloat(e.target.value);
      if (v > 1) {
        state.tryRate = v;
        saveState();
        renderHeader();
        renderBudgetModal();
      }
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "toggleMaybeBudget") {
      state.includeMaybeInBudget = e.target.checked;
      saveState();
      renderHeader();
      renderBudgetModal();
    }
    if (e.target.id === "toggleDailyFood") {
      state.includeDailyFood = e.target.checked;
      saveState();
      renderHeader();
      renderBudgetModal();
    }
  });

  // Custom Idea Form
  document.getElementById("customIdeaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("ciTitle").value.trim();
    if (!title) return;
    const category = document.getElementById("ciCategory").value;
    const region = document.getElementById("ciRegion").value;
    const costEur2 = Number(document.getElementById("ciCost").value) || 0;
    const summary = document.getElementById("ciSummary").value.trim() || "Custom idea added to pool.";
    const url = document.getElementById("ciUrl").value.trim();
    const id = "custom-" + Date.now();
    const fallbackImg = {
      Tokyo: "assets/shibuya-parco.jpg",
      Kyoto: "assets/pontocho.jpg",
      "Lake Biwa & Nagoya": "assets/azuchi-ruins.jpg",
      "Kamakura & Fuji": "assets/enoshima-fuji.jpg",
      Seoul: "assets/seongsu.jpg"
    }[region] || "assets/nijo-castle.jpg";

    state.customItems.unshift({
      id,
      category,
      region,
      subtag: "Custom Idea",
      title,
      subtitle: `${region} · Added by you`,
      img: fallbackImg,
      costEur2,
      costLabel: `€${costEur2} est. for 2`,
      localPrice: `Custom (€${costEur2})`,
      summary,
      details: ["Custom pool item — edit notes or triage anytime."],
      links: url ? [{ label: "Reference Link", url }] : []
    });
    state.statuses[id] = "approved";
    saveState();
    e.target.reset();
    closeModal("addModal");
    renderAll();
    toast("✓ Added custom idea to Approved Pool");
  });

  renderAll();
})();
