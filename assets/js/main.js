/* =========================================================
   COMPUS TECHNOLOGY — Main script
   ---------------------------------------------------------
   - Render katalog dari data.js
   - Pencarian, filter kategori, dan sorting
   - Modal detail produk
   - Tombol WhatsApp otomatis
   - Menu mobile, FAQ, animasi, dan form kontak
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Helper ---------- */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const rupiah = (value) => "Rp " + Number(value).toLocaleString("id-ID");
  const esc = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const icon = (name, extraClass = "") =>
    `<svg class="icon ${extraClass}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Nomor & link WhatsApp ---------- */
  const waNumber = (() => {
    let digits = String(STORE.whatsapp).replace(/\D/g, "");
    if (digits.startsWith("0")) digits = "62" + digits.slice(1);
    return digits;
  })();

  const waUrl = (message) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  const productMessage = (product) =>
    `Halo COMPUS TECHNOLOGY, saya tertarik dengan ${product.name} (${rupiah(
      product.price
    )}). Apakah stoknya masih tersedia?`;

  /* ---------- Ilustrasi produk (SVG) ---------- */
  const PALETTES = {
    laptop: { c1: "#38d9ff", c2: "#4f8cff", rgb: "56, 217, 255" },
    desktop: { c1: "#a78bfa", c2: "#4f8cff", rgb: "167, 139, 250" },
    monitor: { c1: "#34e39b", c2: "#38d9ff", rgb: "52, 227, 155" },
    accessory: { c1: "#f5bb4d", c2: "#ff7e59", rgb: "245, 187, 77" },
  };

  const svgDefs = (uid, c1, c2) => `
    <defs>
      <linearGradient id="wall-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c1}" stop-opacity=".8"/>
        <stop offset=".55" stop-color="${c2}" stop-opacity=".45"/>
        <stop offset="1" stop-color="#081426"/>
      </linearGradient>
      <linearGradient id="screen-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0c1b2e"/>
        <stop offset="1" stop-color="#050b15"/>
      </linearGradient>
      <linearGradient id="metal-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dfeaf5"/>
        <stop offset=".55" stop-color="#a9bccf"/>
        <stop offset="1" stop-color="#7b90a7"/>
      </linearGradient>
      <linearGradient id="dark-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#26374d"/>
        <stop offset="1" stop-color="#0a1525"/>
      </linearGradient>
      <radialGradient id="shadow-${uid}" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#000" stop-opacity=".7"/>
        <stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
    </defs>
  `;

  const artLaptop = (uid, c1, c2) => `
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      ${svgDefs(uid, c1, c2)}
      <ellipse cx="200" cy="237" rx="130" ry="13" fill="url(#shadow-${uid})"/>
      <rect x="70" y="30" width="260" height="169" rx="15" fill="#152235" stroke="#31425a" stroke-width="1.5"/>
      <rect x="80" y="40" width="240" height="143" rx="7" fill="url(#screen-${uid})"/>
      <rect x="80" y="40" width="240" height="143" rx="7" fill="url(#wall-${uid})" opacity=".4"/>
      <circle cx="270" cy="86" r="56" fill="${c1}" opacity=".13"/>
      <circle cx="270" cy="86" r="36" fill="${c2}" opacity=".18"/>
      <path d="M80 152 Q142 112 196 138 T320 112 V183 H80Z" fill="${c2}" opacity=".13"/>
      <g stroke="#c8f6ff" stroke-opacity=".06">
        <path d="M100 40v143M140 40v143M180 40v143M220 40v143M260 40v143M300 40v143"/>
        <path d="M80 70h240M80 100h240M80 130h240M80 160h240"/>
      </g>
      <circle cx="200" cy="103" r="25" fill="none" stroke="${c1}" stroke-opacity=".7" stroke-width="1.3"/>
      <path d="M209 94a12 12 0 1 0 0 18" fill="none" stroke="${c1}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="218" cy="103" r="2.2" fill="${c2}"/>
      <path d="M80 40h240L204 183H80Z" fill="#ffffff" opacity=".025"/>
      <circle cx="200" cy="35.5" r="1.4" fill="#4d647e"/>
      <rect x="70" y="188" width="260" height="11" rx="5.5" fill="#9fb3c6"/>
      <path d="M48 199h304l22 26c2 4-1 7-6 7H32c-5 0-8-3-6-7Z" fill="url(#metal-${uid})"/>
      <path d="M48 199h304l4 6H44Z" fill="#e6f1fa" opacity=".55"/>
      <rect x="166" y="202" width="68" height="6" rx="3" fill="#5a7087" opacity=".5"/>
      <path d="M34 232h332" stroke="#5a7087" stroke-opacity=".35"/>
    </svg>
  `;

  const artDesktop = (uid, c1, c2) => `
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      ${svgDefs(uid, c1, c2)}
      <ellipse cx="200" cy="238" rx="158" ry="13" fill="url(#shadow-${uid})"/>
      <rect x="26" y="56" width="86" height="164" rx="11" fill="url(#dark-${uid})" stroke="#384b63" stroke-width="1.4"/>
      <rect x="34" y="64" width="70" height="148" rx="8" fill="#071120" stroke="#22354c"/>
      <rect x="34" y="64" width="70" height="12" rx="8" fill="${c1}" opacity=".14"/>
      <circle cx="42" cy="76" r="2.2" fill="${c1}"/>
      <circle cx="68" cy="103" r="15" fill="#0a1626" stroke="${c1}" stroke-opacity=".4"/>
      <circle cx="68" cy="103" r="7" fill="none" stroke="${c2}" stroke-opacity=".65" stroke-dasharray="2.5 3.5"/>
      <circle cx="68" cy="137" r="15" fill="#0a1626" stroke="${c1}" stroke-opacity=".4"/>
      <circle cx="68" cy="137" r="7" fill="none" stroke="${c2}" stroke-opacity=".65" stroke-dasharray="2.5 3.5"/>
      <circle cx="68" cy="171" r="15" fill="#0a1626" stroke="${c1}" stroke-opacity=".4"/>
      <circle cx="68" cy="171" r="7" fill="none" stroke="${c2}" stroke-opacity=".65" stroke-dasharray="2.5 3.5"/>
      <rect x="34" y="190" width="70" height="1" fill="#31445c"/>
      <circle cx="42" cy="204" r="2" fill="#34e39b"/>
      <rect x="122" y="34" width="248" height="160" rx="13" fill="#152235" stroke="#31425a" stroke-width="1.5"/>
      <rect x="130" y="42" width="232" height="136" rx="7" fill="url(#screen-${uid})"/>
      <rect x="130" y="42" width="232" height="136" rx="7" fill="url(#wall-${uid})" opacity=".33"/>
      <circle cx="318" cy="78" r="42" fill="${c1}" opacity=".12"/>
      <circle cx="318" cy="78" r="24" fill="${c2}" opacity=".16"/>
      <rect x="146" y="58" width="66" height="7" rx="3.5" fill="#dff7ff" opacity=".4"/>
      <rect x="146" y="71" width="44" height="4" rx="2" fill="#dff7ff" opacity=".18"/>
      <rect x="146" y="90" width="62" height="36" rx="5" fill="#ffffff" opacity=".045"/>
      <rect x="146" y="134" width="62" height="24" rx="5" fill="#ffffff" opacity=".035"/>
      <rect x="216" y="90" width="128" height="68" rx="6" fill="#ffffff" opacity=".035"/>
      <path d="M228 142l18-16 17 9 20-23 16 12 22-27" fill="none" stroke="${c1}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
      <circle cx="343" cy="97" r="3" fill="${c2}"/>
      <rect x="228" y="98" width="22" height="4" rx="2" fill="#dff7ff" opacity=".25"/>
      <rect x="216" y="166" width="128" height="4" rx="2" fill="#ffffff" opacity=".06"/>
      <path d="M146 166h62" stroke="${c2}" stroke-width="2" stroke-linecap="round" opacity=".5"/>
      <path d="M130 42h232L234 178H130Z" fill="#ffffff" opacity=".02"/>
      <path d="M230 194h30v24h-30z" fill="url(#metal-${uid})"/>
      <path d="M194 218h102l10 10H184z" fill="url(#metal-${uid})"/>
      <path d="M194 218h102l2 2H192z" fill="#e6f1fa" opacity=".55"/>
      <path d="M126 238h262" stroke="#5a7087" stroke-opacity=".25"/>
    </svg>
  `;

  const artMonitor = (uid, c1, c2) => `
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      ${svgDefs(uid, c1, c2)}
      <ellipse cx="200" cy="240" rx="142" ry="11" fill="url(#shadow-${uid})"/>
      <rect x="36" y="32" width="328" height="182" rx="15" fill="#152235" stroke="#31425a" stroke-width="1.5"/>
      <rect x="46" y="42" width="308" height="156" rx="7" fill="url(#screen-${uid})"/>
      <rect x="46" y="42" width="308" height="156" rx="7" fill="url(#wall-${uid})" opacity=".32"/>
      <circle cx="300" cy="92" r="62" fill="${c1}" opacity=".1"/>
      <circle cx="300" cy="92" r="38" fill="${c2}" opacity=".15"/>
      <rect x="62" y="58" width="68" height="124" rx="6" fill="#ffffff" opacity=".04"/>
      <rect x="72" y="70" width="40" height="5" rx="2.5" fill="#dff7ff" opacity=".4"/>
      <rect x="72" y="84" width="48" height="3" rx="1.5" fill="#dff7ff" opacity=".16"/>
      <rect x="72" y="94" width="36" height="3" rx="1.5" fill="#dff7ff" opacity=".16"/>
      <rect x="72" y="104" width="44" height="3" rx="1.5" fill="#dff7ff" opacity=".16"/>
      <rect x="72" y="120" width="48" height="26" rx="4" fill="${c1}" opacity=".12"/>
      <rect x="72" y="158" width="28" height="4" rx="2" fill="${c2}" opacity=".35"/>
      <rect x="146" y="58" width="188" height="66" rx="6" fill="#ffffff" opacity=".04" stroke="#ffffff" stroke-opacity=".05"/>
      <path d="M160 108l22-18 18 8 24-26 20 14 26-24 26 16 24-20" fill="none" stroke="${c1}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
      <rect x="146" y="136" width="58" height="46" rx="5" fill="#ffffff" opacity=".035"/>
      <rect x="212" y="136" width="58" height="46" rx="5" fill="#ffffff" opacity=".035"/>
      <rect x="278" y="136" width="56" height="46" rx="5" fill="${c2}" opacity=".08"/>
      <path d="M158 164v-8M172 166v-14M186 164v-6" stroke="${c1}" stroke-width="3" stroke-linecap="round" opacity=".65"/>
      <path d="M224 166v-12M238 166v-20M252 166v-8" stroke="${c2}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
      <rect x="46" y="42" width="308" height="156" rx="7" fill="none" stroke="#ffffff" stroke-opacity=".04"/>
      <path d="M46 42h308L250 198H46Z" fill="#ffffff" opacity=".018"/>
      <rect x="184" y="214" width="32" height="14" fill="url(#metal-${uid})"/>
      <path d="M140 228h120q7 0 9 6H131q2-6 9-6Z" fill="url(#metal-${uid})"/>
      <path d="M140 228h120l2 2H138z" fill="#e6f1fa" opacity=".55"/>
      <path d="M120 240h200" stroke="#5a7087" stroke-opacity=".22"/>
    </svg>
  `;

  const artKeyboard = (uid, c1, c2) => {
    const keyW = 17;
    const keyH = 13;
    const keyGap = 4;
    const rows = [];

    for (let row = 0; row < 4; row += 1) {
      const total = 13 * keyW + 12 * keyGap;
      const startX = 52 + (296 - total) / 2;
      const y = 88 + row * (keyH + keyGap);
      for (let i = 0; i < 13; i += 1) {
        const x = startX + i * (keyW + keyGap);
        const accent = (row === 0 && (i === 0 || i === 12)) || (row === 2 && i === 12);
        rows.push(`
          <g>
            <rect x="${x.toFixed(1)}" y="${y}" width="${keyW}" height="${keyH}" rx="3"
              fill="${accent ? c1 : "#1a2839"}" fill-opacity="${accent ? ".38" : "1"}"
              stroke="${accent ? c1 : "#33465d"}" stroke-opacity="${accent ? ".55" : "1"}"/>
            <rect x="${(x + 4.5).toFixed(1)}" y="${y + 4.5}" width="8" height="4" rx="1"
              fill="#cfe4f7" opacity="${accent ? ".5" : ".16"}"/>
          </g>
        `);
      }
    }

    const bottomTotal = 4 * keyW + 3 * keyGap + keyGap + 96 + keyGap + 4 * keyW + 3 * keyGap;
    const bottomStart = 52 + (296 - bottomTotal) / 2;
    const bottomY = 88 + 4 * (keyH + keyGap);
    const bottomKeys = [];
    for (let i = 0; i < 4; i += 1) {
      const x = bottomStart + i * (keyW + keyGap);
      bottomKeys.push(`
        <g>
          <rect x="${x.toFixed(1)}" y="${bottomY}" width="${keyW}" height="${keyH}" rx="3" fill="#1a2839" stroke="#33465d"/>
          <rect x="${(x + 4.5).toFixed(1)}" y="${bottomY + 4.5}" width="8" height="4" rx="1" fill="#cfe4f7" opacity=".16"/>
        </g>
      `);
    }
    const spaceX = bottomStart + 4 * (keyW + keyGap);
    bottomKeys.push(`
      <rect x="${spaceX.toFixed(1)}" y="${bottomY}" width="96" height="${keyH}" rx="3" fill="#22344a" stroke="#3a506a"/>
      <rect x="${(spaceX + 40).toFixed(1)}" y="${bottomY + 4.5}" width="16" height="4" rx="1" fill="#cfe4f7" opacity=".18"/>
    `);
    for (let i = 0; i < 4; i += 1) {
      const x = spaceX + 96 + keyGap + i * (keyW + keyGap);
      bottomKeys.push(`
        <g>
          <rect x="${x.toFixed(1)}" y="${bottomY}" width="${keyW}" height="${keyH}" rx="3"
            fill="${i === 3 ? c2 : "#1a2839"}" fill-opacity="${i === 3 ? ".3" : "1"}"
            stroke="${i === 3 ? c2 : "#33465d"}" stroke-opacity="${i === 3 ? ".5" : "1"}"/>
          <rect x="${(x + 4.5).toFixed(1)}" y="${bottomY + 4.5}" width="8" height="4" rx="1" fill="#cfe4f7" opacity=".16"/>
        </g>
      `);
    }

    return `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        ${svgDefs(uid, c1, c2)}
        <ellipse cx="200" cy="222" rx="148" ry="11" fill="url(#shadow-${uid})"/>
        <g transform="rotate(-1.1 200 134)">
          <rect x="44" y="72" width="312" height="124" rx="16" fill="url(#dark-${uid})" stroke="#3a4b62" stroke-width="1.4"/>
          <rect x="52" y="80" width="296" height="104" rx="11" fill="#081322" stroke="#24364c"/>
          <path d="M60 80h280L260 184H60Z" fill="#ffffff" opacity=".022"/>
          ${rows.join("")}
          ${bottomKeys.join("")}
          <rect x="64" y="184" width="272" height="5" rx="2.5" fill="${c1}" opacity=".22"/>
          <circle cx="330" cy="85" r="2" fill="${c1}" opacity=".8"/>
          <circle cx="337" cy="85" r="2" fill="${c2}" opacity=".5"/>
          <circle cx="344" cy="85" r="2" fill="#34e39b" opacity=".45"/>
        </g>
      </svg>
    `;
  };

  const artFor = (product, suffix = "c") => {
    const palette = PALETTES[product.type] || PALETTES.laptop;
    const uid = `${String(product.id).replace(/[^a-z0-9]/gi, "")}-${suffix}`;
    const { c1, c2 } = palette;
    if (product.type === "desktop") return artDesktop(uid, c1, c2);
    if (product.type === "monitor") return artMonitor(uid, c1, c2);
    if (product.type === "accessory") return artKeyboard(uid, c1, c2);
    return artLaptop(uid, c1, c2);
  };

  /* ---------- Bind data toko ke halaman ---------- */
  const bindStore = () => {
    $$("[data-store]").forEach((el) => {
      const key = el.dataset.store;
      if (STORE[key]) el.textContent = STORE[key];
    });

    $$("[data-wa]").forEach((el) => {
      const key = el.dataset.wa;
      const message = STORE.messages[key] || STORE.messages.default;
      el.href = waUrl(message);
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    $$("[data-store-href]").forEach((el) => {
      const key = el.dataset.storeHref;
      if (key === "instagram") el.href = STORE.instagramUrl;
      if (key === "email") el.href = `mailto:${STORE.email}`;
    });

    $$("[data-maps]").forEach((el) => {
      el.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        STORE.mapsQuery
      )}`;
    });

    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  };

  /* ---------- Katalog ---------- */
  const grid = $("#product-grid");
  const filterBar = $("#category-filters");
  const searchInput = $("#product-search");
  const sortSelect = $("#product-sort");
  const resultsCount = $("#results-count");

  const state = {
    category: "Semua",
    query: "",
    sort: "featured",
  };

  const categoriesList = ["Semua", ...CATEGORIES];

  const getVisibleProducts = () => {
    const query = state.query.trim().toLowerCase();
    let list = PRODUCTS.filter((product) => {
      const matchCategory =
        state.category === "Semua" || product.category === state.category;
      if (!matchCategory) return false;
      if (!query) return true;
      return [product.name, product.category, product.condition, product.badge, ...(product.specs || [])]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    });

    if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  };

  const renderFilters = () => {
    if (!filterBar) return;
    filterBar.innerHTML = categoriesList
      .map((category) => {
        const count =
          category === "Semua"
            ? PRODUCTS.length
            : PRODUCTS.filter((p) => p.category === category).length;
        const active = state.category === category;
        return `<button type="button" class="filter${active ? " is-active" : ""}"
          data-cat="${esc(category)}" aria-pressed="${active}">
          ${esc(category)} <span>${count}</span>
        </button>`;
      })
      .join("");
  };

  const renderProducts = () => {
    if (!grid) return;
    const list = getVisibleProducts();

    if (resultsCount) {
      resultsCount.textContent =
        state.category === "Semua" && !state.query
          ? `Menampilkan ${PRODUCTS.length} unit pilihan`
          : `Menampilkan ${list.length} dari ${PRODUCTS.length} unit`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty">
          <span class="empty__icon">${icon("search")}</span>
          <h3>Unit belum ketemu</h3>
          <p>Coba kata kunci lain atau reset filter. Bisa juga request unit sesuai kebutuhanmu lewat WhatsApp.</p>
          <button type="button" class="btn btn--ghost btn--sm" data-reset>Reset filter</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map((product, index) => {
        const palette = PALETTES[product.type] || PALETTES.laptop;
        const oldPrice = product.oldPrice
          ? `<s>${rupiah(product.oldPrice)}</s>`
          : "";
        const badge = product.badge
          ? `<span class="badge badge--hot">${esc(product.badge)}</span>`
          : "";
        const specs = (product.specs || [])
          .slice(0, 3)
          .map((spec) => `<li>${esc(spec)}</li>`)
          .join("");

        return `
          <article class="product-card" style="--i:${index}; --glow:${palette.rgb}">
            <div class="product-thumb thumb--${esc(product.type)}">
              <div class="badges">
                ${badge}
                <span class="badge badge--cond">${esc(product.condition)} ${esc(product.grade)}</span>
              </div>
              <div class="art" aria-hidden="true">${artFor(product, "c")}</div>
              <span class="stock">Stok ${Number(product.stock)}</span>
              <button type="button" class="thumb-open" data-open="${esc(product.id)}"
                aria-label="Lihat detail ${esc(product.name)}">
                <span class="thumb-cta">${icon("eye")} Lihat detail</span>
              </button>
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span>${esc(product.category)}</span>
                <span class="dot" aria-hidden="true"></span>
                <span class="rating">${icon("star")} ${product.rating.toFixed(1).replace(".", ",")}</span>
              </div>
              <h3><button type="button" data-open="${esc(product.id)}">${esc(product.name)}</button></h3>
              <ul class="specs" aria-label="Spesifikasi singkat">
                ${specs}
              </ul>
              <div class="product-foot">
                <div class="price">
                  <strong>${rupiah(product.price)}</strong>
                  ${oldPrice}
                </div>
                <a class="card-wa" href="${waUrl(productMessage(product))}"
                  target="_blank" rel="noopener noreferrer"
                  aria-label="Tanya ${esc(product.name)} via WhatsApp"
                  title="Tanya via WhatsApp">
                  ${icon("wa")}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  };

  const resetFilters = () => {
    state.category = "Semua";
    state.query = "";
    state.sort = "featured";
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "featured";
    renderFilters();
    renderProducts();
  };

  const initCatalog = () => {
    if (!grid) return;
    renderFilters();
    renderProducts();

    if (filterBar) {
      filterBar.addEventListener("click", (event) => {
        const button = event.target.closest("[data-cat]");
        if (!button) return;
        state.category = button.dataset.cat;
        renderFilters();
        renderProducts();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        renderProducts();
      });

      searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          searchInput.value = "";
          state.query = "";
          renderProducts();
          searchInput.blur();
        }
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderProducts();
      });
    }

    grid.addEventListener("click", (event) => {
      const reset = event.target.closest("[data-reset]");
      if (reset) {
        resetFilters();
        return;
      }
      const opener = event.target.closest("[data-open]");
      if (opener) openProduct(opener.dataset.open);
    });

    $$("[data-category-link]").forEach((link) => {
      link.addEventListener("click", () => {
        const category = link.dataset.categoryLink;
        if (!categoriesList.includes(category)) return;
        state.category = category;
        state.query = "";
        if (searchInput) searchInput.value = "";
        renderFilters();
        renderProducts();
      });
    });
  };

  /* ---------- Modal detail produk ---------- */
  const modal = $("#product-modal");
  const modalArt = $("#modal-art");
  const modalMeta = $("#modal-meta");
  const modalTitle = $("#modal-title");
  const modalRating = $("#modal-rating");
  const modalPrice = $("#modal-price");
  const modalNote = $("#modal-note");
  const modalSpecs = $("#modal-specs");
  const modalWarranty = $("#modal-warranty");
  const modalWa = $("#modal-wa");
  let lastTrigger = null;

  const openProduct = (id) => {
    if (!modal) return;
    const product = PRODUCTS.find((item) => item.id === id);
    if (!product) return;

    const palette = PALETTES[product.type] || PALETTES.laptop;
    lastTrigger = document.activeElement;

    modalArt.style.setProperty("--glow", palette.rgb);
    modalArt.innerHTML = `
      <div class="badges">
        ${product.badge ? `<span class="badge badge--hot">${esc(product.badge)}</span>` : ""}
        <span class="badge badge--cond">${esc(product.condition)} ${esc(product.grade)}</span>
      </div>
      ${artFor(product, "m")}
    `;

    modalMeta.innerHTML = `
      <span>${esc(product.category)}</span>
      <span class="badge badge--cond">${esc(product.condition)} ${esc(product.grade)}</span>
    `;

    modalTitle.textContent = product.name;
    modalRating.innerHTML = `
      <span class="stars">${icon("star")}${icon("star")}${icon("star")}${icon("star")}${icon("star")}</span>
      <span>${product.rating.toFixed(1).replace(".", ",")} · ${Number(product.sold)} terjual</span>
      <span class="dot" aria-hidden="true"></span>
      <span>Stok ${Number(product.stock)}</span>
    `;
    modalPrice.innerHTML = `<span>${rupiah(product.price)}</span>${
      product.oldPrice ? `<s>${rupiah(product.oldPrice)}</s>` : ""
    }`;
    modalNote.textContent = product.note;
    modalSpecs.innerHTML = (product.specs || [])
      .map((spec) => `<li>${esc(spec)}</li>`)
      .join("");
    modalWarranty.innerHTML = `${icon("shield")} ${esc(product.warranty)}`;
    modalWa.href = waUrl(productMessage(product));
    modalWa.target = "_blank";
    modalWa.rel = "noopener noreferrer";

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    document.body.classList.add("modal-open");
    modal.scrollTop = 0;

    const closeButton = $(".modal__close", modal);
    if (closeButton) closeButton.focus();
  };

  const closeProduct = () => {
    if (!modal) return;
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
      document.body.classList.remove("modal-open");
    }
  };

  const initModal = () => {
    if (!modal) return;

    const closeButton = $("[data-modal-close]", modal);
    if (closeButton) closeButton.addEventListener("click", closeProduct);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProduct();
    });

    modal.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus({ preventScroll: true });
      }
    });
  };

  /* ---------- Menu mobile & header ---------- */
  const initNavigation = () => {
    const toggle = $("#nav-toggle");
    const nav = $("#primary-nav");
    const header = $("#site-header");

    const closeMenu = () => {
      if (!nav || !toggle) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu navigasi");
    };

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      });

      nav.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
      });

      document.addEventListener("click", (event) => {
        if (!nav.classList.contains("is-open")) return;
        if (nav.contains(event.target) || toggle.contains(event.target)) return;
        closeMenu();
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 960) closeMenu();
      });
    }

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const navLinks = $$(".nav__link");
    const sections = ["beranda", "produk", "tentang", "faq", "kontak"]
      .map((id) => ({
        id,
        el: document.getElementById(id),
        link: $(`.nav__link[href="#${id}"]`),
      }))
      .filter((section) => section.el && section.link);

    if (!sections.length) return;

    let navTicking = false;

    const updateActiveSection = () => {
      navTicking = false;
      const offset = 132;
      let current = sections[0];

      sections.forEach((section) => {
        if (section.el.getBoundingClientRect().top <= offset) current = section;
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) current = sections[sections.length - 1];

      navLinks.forEach((link) => link.classList.remove("is-active"));
      current.link.classList.add("is-active");
    };

    const requestNavUpdate = () => {
      if (navTicking) return;
      navTicking = true;
      window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", requestNavUpdate, { passive: true });
    window.addEventListener("resize", requestNavUpdate);
    updateActiveSection();
  };

  /* ---------- Reveal on scroll & counter ---------- */
  const initReveals = () => {
    const items = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || reducedMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((item) => observer.observe(item));
  };

  const initCounters = () => {
    const counters = $$("[data-count]");
    if (!counters.length) return;

    const formatValue = (el, value) => {
      const decimals = Number(el.dataset.decimals || 0);
      return (
        Number(value).toLocaleString("id-ID", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + (el.dataset.suffix || "")
      );
    };

    const animate = (el) => {
      const target = Number(el.dataset.count);
      if (reducedMotion) {
        el.textContent = formatValue(el, target);
        return;
      }
      const duration = 1400;
      let start = null;

      const tick = (timestamp) => {
        if (start === null) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatValue(el, target * eased);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = formatValue(el, target);
        }
      };

      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));
  };

  /* ---------- FAQ ---------- */
  const initFaq = () => {
    const items = $$(".faq-item");
    items.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  };

  /* ---------- Form kontak ---------- */
  const initContactForm = () => {
    const form = $("#contact-form");
    if (!form) return;
    const success = $("#form-success");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const nama = String(data.get("nama") || "").trim();
      const telepon = String(data.get("telepon") || "").trim();
      const minat = String(data.get("minat") || "Lainnya");
      const pesan = String(data.get("pesan") || "").trim();

      const message = [
        `Halo COMPUS TECHNOLOGY! Saya ${nama} (${telepon}).`,
        "",
        `Minat: ${minat}`,
        pesan ? `Pesan: ${pesan}` : "Mohon dibantu rekomendasi unit yang cocok.",
        "",
        "Terima kasih!",
      ].join("\n");

      window.open(waUrl(message), "_blank", "noopener,noreferrer");

      if (success) {
        success.hidden = false;
        window.setTimeout(() => {
          success.hidden = true;
        }, 6000);
      }
      form.reset();
    });
  };

  /* ---------- Shortcut "/" untuk pencarian ---------- */
  const initShortcut = () => {
    if (!searchInput) return;
    document.addEventListener("keydown", (event) => {
      if (event.key !== "/") return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      const typing = /INPUT|TEXTAREA|SELECT/.test(tag);
      if (typing || (modal && modal.open)) return;
      event.preventDefault();
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    });
  };

  /* ---------- Init ---------- */
  bindStore();

  const heroArt = $("#hero-art");
  if (heroArt) heroArt.innerHTML = artLaptop("hero", "#38d9ff", "#4f8cff");

  initCatalog();
  initModal();
  initNavigation();
  initReveals();
  initCounters();
  initFaq();
  initContactForm();
  initShortcut();
})();
