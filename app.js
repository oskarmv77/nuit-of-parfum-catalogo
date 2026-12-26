const WHATSAPP_NUMBER = "573154260543";
const BRAND_NAME = "NUIT PERFUMERÍA";
const JSON_URL = "productos.json";

// Video por defecto si una fragancia no tiene video propio asignado
const DEFAULT_PERFUME_VIDEO = "img/imagination.mp4";

// Asigna un video por cada perfume (por nombre en minúsculas o por ID)
const PERFUME_VIDEOS = {
  "imagination": "img/imagination.mp4",
  "nitro red": "img/nitro_red.mp4",
  "kayali marshmallow": "img/kayali_marshmallow.mp4",
  "silver mountain": "img/silver_mountain.mp4",
  "thank u next": "img/thank_u_next.mp4",
  "yara elixir": "img/yara_elixir.mp4"
};

// Respaldo inicial por si se abre index.html directamente desde el disco sin servidor
const PRODUCTOS_RESPALDO = [
  {
    id: 37,
    nombre: "IMAGINATION",
    descripcion: "Imagination de Louis Vuitton es una fragancia masculina cítrica aromática lanzada en 2021 y creada por el perfumista Jacques Cavallier Belletrud.",
    categoria: "Diseñador",
    categoria_slug: "disenador",
    genero: "hombre",
    precio: 35000,
    tallas: [{ ml: "50", precio: 35000, stock: null }],
    acordes: ["Cítrico", "Té negro", "Ambroxan"],
    imagen: "img/p_1792201126_9f67747f.jpg",
    imagen_acordes: "img/acordes_37_1792201144.png",
    agotado: false,
    destacado: true
  }
];

window.PRODUCTOS_RESPALDO = PRODUCTOS_RESPALDO;

const state = {
  productos: [],
  actualizadoEn: "",
  search: "",
  gender: "todos",
  category: "todas",
  heroProductId: null,
  heroSizeIndex: 0,
  heroViewMode: "perfume", // "perfume" | "acordes"
  cart: []
};

const els = {
  header: document.getElementById("siteHeader"),
  btnFocusSearch: document.getElementById("btnFocusSearch"),
  heroBgVideoA: document.getElementById("heroBgVideoA"),
  heroBgVideoB: document.getElementById("heroBgVideoB"),
  heroAtmosphere: document.getElementById("heroAtmosphere"),
  heroKicker: document.getElementById("heroKicker"),
  heroTitle: document.getElementById("heroTitle"),
  heroSizes: document.getElementById("heroSizes"),
  heroPrice: document.getElementById("heroPrice"),
  heroStockTag: document.getElementById("heroStockTag"),
  heroAddBtn: document.getElementById("heroAddBtn"),
  heroWaBtn: document.getElementById("heroWaBtn"),
  heroTopNotes: document.getElementById("heroTopNotes"),
  heroHeartNotes: document.getElementById("heroHeartNotes"),
  heroBaseNotes: document.getElementById("heroBaseNotes"),
  heroShowcaseList: document.getElementById("heroShowcaseList"),
  searchInput: document.getElementById("searchInput"),
  genderFilters: document.getElementById("genderFilters"),
  categoryFilters: document.getElementById("categoryFilters"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  catalogCount: document.getElementById("catalogCount"),
  productsGrid: document.getElementById("productsGrid"),
  bestsellersGrid: document.getElementById("bestsellersGrid"),
  btnOpenCart: document.getElementById("btnOpenCart"),
  btnCloseCart: document.getElementById("btnCloseCart"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartBadge: document.getElementById("cartBadge"),
  cartTotalUnits: document.getElementById("cartTotalUnits"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  btnCheckoutWhatsapp: document.getElementById("btnCheckoutWhatsapp"),
  btnClearCart: document.getElementById("btnClearCart"),
  currentYear: document.getElementById("currentYear")
};

let activeBgSlot = "A";
let currentHeroVideoUrl = "";
let catalogInitialized = false;

function formatCOP(value) {
  const num = Number(value || 0);
  return "$ " + num.toLocaleString("es-CO");
}

function formatMl(ml) {
  const limpio = String(ml ?? "").trim();
  if (!limpio) return "50 ml";
  return /ml$/i.test(limpio) ? limpio : `${limpio} ml`;
}

// Normaliza un producto del JSON (o respaldo) manteniendo precios y tallas de la BD
function normalizeProduct(raw) {
  const tallasRaw = Array.isArray(raw.tallas) ? raw.tallas : [];
  const presentaciones = tallasRaw.length > 0
    ? tallasRaw.map((t) => ({
        ml: formatMl(t.ml),
        precio: Number(t.precio ?? raw.precio ?? 0)
      }))
    : [{ ml: "50 ml", precio: Number(raw.precio ?? 0) }];

  const acordes = Array.isArray(raw.acordes)
    ? raw.acordes.map((a) => String(a).trim()).filter(Boolean)
    : [];

  const imagen = String(raw.imagen || "").trim();
  const imagenAcordes = String(raw.imagen_acordes || "").trim();
  const video = String(raw.video || "").trim();

  return {
    id: raw.id,
    nombre: String(raw.nombre || "").trim(),
    descripcion: String(raw.descripcion || "").trim(),
    categoria: String(raw.categoria || "General").trim(),
    categoriaSlug: String(raw.categoria_slug || "").trim(),
    genero: String(raw.genero || "unisex").trim().toLowerCase(),
    destacado: Boolean(raw.destacado),
    agotado: Boolean(raw.agotado),
    imagen,
    imagenAcordes,
    video,
    presentaciones,
    precioBase: presentaciones[0]?.precio ?? Number(raw.precio ?? 0),
    acordes
  };
}

function getProductImage(prod, preferAcordes = false) {
  if (!prod) return "img/logo8.png";
  if (preferAcordes && prod.imagenAcordes) {
    return prod.imagenAcordes;
  }
  return prod.imagen || prod.imagenAcordes || "img/logo8.png";
}

function getProductVideo(prod) {
  if (!prod) return DEFAULT_PERFUME_VIDEO;
  if (prod.video) return prod.video;
  if (PERFUME_VIDEOS[prod.id]) return PERFUME_VIDEOS[prod.id];
  const keyName = String(prod.nombre || "").trim().toLowerCase();
  if (PERFUME_VIDEOS[keyName]) return PERFUME_VIDEOS[keyName];
  return DEFAULT_PERFUME_VIDEO;
}

function setHeroBackgroundVideo(videoSrc) {
  const vidA = els.heroBgVideoA;
  const vidB = els.heroBgVideoB;
  if (!vidA || !vidB || !videoSrc) return;
  if (currentHeroVideoUrl === videoSrc) return;

  currentHeroVideoUrl = videoSrc;
  const incoming = activeBgSlot === "A" ? vidB : vidA;
  const outgoing = activeBgSlot === "A" ? vidA : vidB;

  incoming.muted = true;
  incoming.defaultMuted = true;
  incoming.playsInline = true;
  incoming.src = videoSrc;
  incoming.load();

  const revealIncoming = () => {
    const playPromise = incoming.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
    activeBgSlot = activeBgSlot === "A" ? "B" : "A";
  };

  if (incoming.readyState >= 2) {
    revealIncoming();
  } else {
    incoming.addEventListener("loadeddata", revealIncoming, { once: true });
    incoming.onerror = () => {
      if (videoSrc !== DEFAULT_PERFUME_VIDEO && DEFAULT_PERFUME_VIDEO) {
        currentHeroVideoUrl = "";
        setHeroBackgroundVideo(DEFAULT_PERFUME_VIDEO);
      }
    };
  }
}

function getProductById(id) {
  return state.productos.find((p) => String(p.id) === String(id)) || state.productos[0];
}

function getHeroPool() {
  const ordenDestacados = [
    "imagination",
    "nitro red",
    "kayali marshmallow",
    "silver mountain",
    "thank u next",
    "yara elixir"
  ];

  const elegidos = ordenDestacados
    .map((nombre) =>
      state.productos.find((p) => p.nombre.trim().toLowerCase() === nombre)
    )
    .filter(Boolean);

  if (elegidos.length > 0) {
    return elegidos.slice(0, 6);
  }

  const destacados = state.productos.filter((p) => p.destacado);
  const base = destacados.length > 0 ? destacados : state.productos;
  return base.slice(0, 6);
}

function renderHero() {
  const pool = getHeroPool();
  const activeProd = getProductById(state.heroProductId) || pool[0];
  if (!activeProd) return;

  if (state.heroSizeIndex >= activeProd.presentaciones.length) {
    state.heroSizeIndex = 0;
  }

  const currentPres = activeProd.presentaciones[state.heroSizeIndex] || {
    ml: "50 ml",
    precio: activeProd.precioBase
  };

  const showAcordes = state.heroViewMode === "acordes" && Boolean(activeProd.imagenAcordes);
  const videoSrc = getProductVideo(activeProd) || DEFAULT_PERFUME_VIDEO;

  if (els.heroKicker) {
    els.heroKicker.textContent = `${BRAND_NAME} · ${activeProd.categoria}`;
  }
  if (els.heroTitle) {
    els.heroTitle.textContent = activeProd.nombre;
  }
  if (els.heroPrice) {
    els.heroPrice.textContent = formatCOP(currentPres.precio);
  }
  if (els.heroStockTag) {
    els.heroStockTag.textContent = activeProd.agotado ? "Agotado" : "Disponible";
  }
  if (els.heroAddBtn) {
    els.heroAddBtn.disabled = Boolean(activeProd.agotado);
  }

  setHeroBackgroundVideo(videoSrc);

  if (els.heroTopNotes && els.heroHeartNotes && els.heroBaseNotes) {
    if (activeProd.acordes.length > 0) {
      els.heroTopNotes.textContent = activeProd.acordes.slice(0, 2).join(", ") || activeProd.categoria;
      els.heroHeartNotes.textContent = activeProd.descripcion || activeProd.acordes.slice(2, 5).join(", ") || activeProd.nombre;
    } else {
      els.heroTopNotes.textContent = `${activeProd.categoria} · ${activeProd.genero.toUpperCase()}`;
      els.heroHeartNotes.textContent = activeProd.descripcion || "Fragancia seleccionada de colección";
    }
    els.heroBaseNotes.textContent = showAcordes
      ? "Vista de acordes olfativos activa"
      : `Presentación principal: ${currentPres.ml}`;
  }

  if (els.heroSizes) {
    els.heroSizes.innerHTML = "";
    activeProd.presentaciones.forEach((pres, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `size-pill ${idx === state.heroSizeIndex ? "is-active" : ""}`;
      btn.textContent = pres.ml;
      btn.addEventListener("click", () => {
        state.heroSizeIndex = idx;
        renderHero();
      });
      els.heroSizes.appendChild(btn);
    });
  }

  if (els.heroShowcaseList) {
    els.heroShowcaseList.innerHTML = "";
    pool.forEach((item) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `showcase-item ${String(item.id) === String(activeProd.id) ? "is-active" : ""}`;
      row.innerHTML = `
        <img src="${getProductImage(item, false)}" alt="${item.nombre}" class="showcase-item__thumb" loading="eager" />
        <span class="showcase-item__info">
          <span class="showcase-item__name">${item.nombre}</span>
          <span class="showcase-item__price">${formatCOP(item.precioBase)}</span>
        </span>
      `;

      const selectHeroItem = () => {
        if (String(state.heroProductId) !== String(item.id)) {
          state.heroProductId = item.id;
          state.heroSizeIndex = 0;
          state.heroViewMode = "perfume";
          renderHero();
        }
      };

      row.addEventListener("click", selectHeroItem);
      els.heroShowcaseList.appendChild(row);
    });
  }
}

function ensureChordModal() {
  if (document.getElementById("nuitChordBackdrop")) return;

  const backdrop = document.createElement("div");
  backdrop.id = "nuitChordBackdrop";
  backdrop.className = "nuit-chord-backdrop";
  backdrop.hidden = true;
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-labelledby", "nuitChordTitle");

  backdrop.innerHTML = `
    <div class="nuit-chord-modal">
      <button type="button" class="nuit-chord-close" id="nuitChordCloseBtn" aria-label="Cerrar acordes">✕</button>
      <div class="nuit-chord-media">
        <img id="nuitChordImg" src="" alt="" />
      </div>
      <div class="nuit-chord-body">
        <p class="nuit-chord-meta" id="nuitChordMeta"></p>
        <h3 class="nuit-chord-title" id="nuitChordTitle"></h3>
        <p class="nuit-chord-desc" id="nuitChordDesc"></p>
        <div class="nuit-chord-section">
          <span class="nuit-chord-label">Acordes principales</span>
          <div class="nuit-chord-chips" id="nuitChordChips"></div>
        </div>
        <div class="nuit-chord-sizes" id="nuitChordSizes"></div>
        <div class="nuit-chord-footer">
          <strong class="nuit-chord-price" id="nuitChordPrice"></strong>
          <button type="button" class="btn-pill-primary" id="nuitChordAddBtn">
            <span>Agregar a la bolsa</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);

  const closeModal = () => {
    backdrop.classList.remove("is-open");
    backdrop.hidden = true;
  };

  document.getElementById("nuitChordCloseBtn")?.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) closeModal();
  });
}

function openChordModal(prod) {
  if (!prod) return;
  ensureChordModal();

  const backdrop = document.getElementById("nuitChordBackdrop");
  const imgEl = document.getElementById("nuitChordImg");
  const metaEl = document.getElementById("nuitChordMeta");
  const titleEl = document.getElementById("nuitChordTitle");
  const descEl = document.getElementById("nuitChordDesc");
  const chipsEl = document.getElementById("nuitChordChips");
  const sizesEl = document.getElementById("nuitChordSizes");
  const priceEl = document.getElementById("nuitChordPrice");
  const addBtn = document.getElementById("nuitChordAddBtn");

  let selectedIdx = 0;
  const presentations = prod.presentaciones?.length
    ? prod.presentaciones
    : [{ ml: "50 ml", precio: prod.precioBase }];

  const fallbackImg = getProductImage(prod, false);
  const visualSrc = prod.imagenAcordes || fallbackImg;
  if (imgEl) {
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = fallbackImg;
    };
    imgEl.src = visualSrc;
    imgEl.alt = `Acordes de ${prod.nombre}`;
  }
  if (metaEl) metaEl.textContent = `${prod.categoria} · ${prod.genero.toUpperCase()}`;
  if (titleEl) titleEl.textContent = prod.nombre;
  if (descEl) descEl.textContent = prod.descripcion || "Fragancia de colección.";

  if (chipsEl) {
    const chords = prod.acordes?.length ? prod.acordes : [prod.categoria, "Aromático"];
    chipsEl.innerHTML = chords
      .map((chord) => `<span class="nuit-chord-chip">${chord}</span>`)
      .join("");
  }

  const syncPresentation = () => {
    const pres = presentations[selectedIdx] || presentations[0];
    if (priceEl) priceEl.textContent = formatCOP(pres.precio);
    if (addBtn) {
      addBtn.disabled = Boolean(prod.agotado);
      addBtn.onclick = () => {
        backdrop.classList.remove("is-open");
        backdrop.hidden = true;
        addToCart(prod, pres);
      };
    }
  };

  if (sizesEl) {
    sizesEl.innerHTML = "";
    presentations.forEach((pres, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `size-pill ${idx === selectedIdx ? "is-active" : ""}`;
      btn.textContent = pres.ml;
      btn.addEventListener("click", () => {
        selectedIdx = idx;
        sizesEl.querySelectorAll(".size-pill").forEach((b, i) => b.classList.toggle("is-active", i === idx));
        syncPresentation();
      });
      sizesEl.appendChild(btn);
    });
  }

  syncPresentation();
  backdrop.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("is-open"));
}

function getFilteredProducts() {
  const term = state.search.trim().toLowerCase();

  return state.productos.filter((p) => {
    const matchesGender = state.gender === "todos" || p.genero === state.gender;
    const matchesCategory =
      state.category === "todas" ||
      p.categoria.toLowerCase() === state.category.toLowerCase();

    const hayTexto = [
      p.nombre,
      p.categoria,
      p.genero,
      p.descripcion,
      ...p.acordes
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = !term || hayTexto.includes(term);
    return matchesGender && matchesCategory && matchesSearch;
  });
}

function renderCatalog() {
  const list = getFilteredProducts();
  if (els.catalogCount) {
    els.catalogCount.textContent = `${list.length} ${list.length === 1 ? "fragancia disponible" : "fragancias disponibles"}`;
  }

  if (!els.productsGrid) return;

  if (list.length === 0) {
    els.productsGrid.innerHTML = `
      <div class="glass-card" style="grid-column: 1 / -1; text-align: center;">
        <p style="margin: 0 0 12px; color: var(--text-secondary);">
          No encontramos fragancias con ese filtro.
        </p>
        <button type="button" class="btn-pill-primary" id="emptyResetBtn">Ver todo el catálogo</button>
      </div>
    `;
    document.getElementById("emptyResetBtn")?.addEventListener("click", resetFilters);
    return;
  }

  els.productsGrid.innerHTML = "";
  list.forEach((prod) => {
    const pres = prod.presentaciones[0] || { ml: "50 ml", precio: prod.precioBase };
    const card = document.createElement("article");
    card.className = "product-card";
    card.setAttribute("data-product-id", String(prod.id));
    card.innerHTML = `
      <div class="product-card__media">
        <span class="product-card__ml">${pres.ml}</span>
        ${prod.agotado ? `<span class="product-card__status">Agotado</span>` : ""}
        <img src="${getProductImage(prod, false)}" alt="${prod.nombre}" class="product-card__img" loading="lazy" />
      </div>
      <div class="product-card__body">
        <div class="product-card__meta">
          <span>${prod.categoria}</span>
          <span>${prod.genero}</span>
        </div>
        <h3 class="product-card__title">${prod.nombre}</h3>
        <p class="product-card__notes">${prod.acordes.length ? prod.acordes.join(" · ") : prod.descripcion}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${formatCOP(pres.precio)}</span>
          <button
            type="button"
            class="btn-card-add"
            ${prod.agotado ? "disabled" : ""}
          >
            ${prod.agotado ? "Agotado" : "Agregar"}
          </button>
        </div>
      </div>
    `;

    const mediaBox = card.querySelector(".product-card__media");
    if (mediaBox) {
      mediaBox.style.cursor = "pointer";
      mediaBox.addEventListener("click", () => openChordModal(prod));
    }

    card.querySelector(".btn-card-add")?.addEventListener("click", () => {
      addToCart(prod, pres);
    });

    els.productsGrid.appendChild(card);
  });
}

function renderBestsellers() {
  if (!els.bestsellersGrid) return;
  const best = state.productos.filter((p) => p.destacado).slice(0, 4);
  const items = best.length > 0 ? best : state.productos.slice(0, 4);
  els.bestsellersGrid.innerHTML = "";

  items.forEach((prod) => {
    const pres = prod.presentaciones[0] || { ml: "50 ml", precio: prod.precioBase };
    const card = document.createElement("article");
    card.className = "bestseller-card";
    card.innerHTML = `
      <div class="bestseller-card__top">
        <img src="${getProductImage(prod, false)}" alt="${prod.nombre}" class="bestseller-card__img" loading="lazy" />
        <div>
          <span class="bestseller-card__tag">${prod.categoria} · ${pres.ml}</span>
          <h3 class="bestseller-card__title">${prod.nombre}</h3>
          <strong class="bestseller-card__price">${formatCOP(pres.precio)}</strong>
        </div>
      </div>
      <p class="bestseller-card__desc">${prod.descripcion}</p>
      <button type="button" class="btn-pill-primary btn-full" ${prod.agotado ? "disabled" : ""}>
        <span>${prod.agotado ? "Agotado" : "Agregar al pedido"}</span>
        <span aria-hidden="true">↗</span>
      </button>
    `;

    const topBox = card.querySelector(".bestseller-card__top");
    if (topBox) {
      topBox.style.cursor = "pointer";
      topBox.addEventListener("click", () => openChordModal(prod));
    }

    card.querySelector("button")?.addEventListener("click", () => {
      addToCart(prod, pres);
    });

    els.bestsellersGrid.appendChild(card);
  });
}

function addToCart(product, presentation) {
  if (!product || product.agotado) return;
  const key = `${product.id}__${presentation.ml}`;
  const existing = state.cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      nombre: product.nombre,
      ml: presentation.ml,
      precio: Number(presentation.precio || 0),
      imagen: getProductImage(product, false),
      qty: 1
    });
  }

  renderCart();
  openCart();
}

window.addToCart = addToCart;

function updateCartQty(key, delta) {
  const idx = state.cart.findIndex((item) => item.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  renderCart();
}

function renderCart() {
  const totalUnits = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = state.cart.reduce((acc, item) => acc + item.qty * item.precio, 0);

  if (els.cartBadge) els.cartBadge.textContent = String(totalUnits);
  if (els.cartTotalUnits) els.cartTotalUnits.textContent = String(totalUnits);
  if (els.cartSubtotal) els.cartSubtotal.textContent = formatCOP(subtotal);

  if (!els.cartItemsContainer) return;

  if (state.cart.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <p class="cart-empty">Tu bolsa está vacía. Agrega fragancias desde el inicio o el catálogo.</p>
    `;
    return;
  }

  els.cartItemsContainer.innerHTML = "";
  state.cart.forEach((item) => {
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}" class="cart-item__img" />
      <div>
        <h4 class="cart-item__name">${item.nombre}</h4>
        <p class="cart-item__meta">${item.ml} · ${formatCOP(item.precio)} c/u</p>
        <span class="cart-item__price">${formatCOP(item.precio * item.qty)}</span>
      </div>
      <div class="cart-qty">
        <button type="button" aria-label="Restar cantidad">−</button>
        <span>${item.qty}</span>
        <button type="button" aria-label="Sumar cantidad">+</button>
      </div>
    `;

    const [minusBtn, plusBtn] = el.querySelectorAll("button");
    minusBtn.addEventListener("click", () => updateCartQty(item.key, -1));
    plusBtn.addEventListener("click", () => updateCartQty(item.key, 1));
    els.cartItemsContainer.appendChild(el);
  });
}

function buildWhatsappOrderMessage() {
  const lines = [
    `Hola *${BRAND_NAME}*, quiero realizar el siguiente pedido:`,
    ""
  ];

  state.cart.forEach((item) => {
    lines.push(`• *${item.nombre}* (${item.ml}) x${item.qty} — ${formatCOP(item.precio * item.qty)}`);
  });

  const total = state.cart.reduce((acc, item) => acc + item.qty * item.precio, 0);
  lines.push("");
  lines.push(`*Total estimado:* ${formatCOP(total)}`);
  return encodeURIComponent(lines.join("\n"));
}

function openCart() {
  if (els.cartBackdrop) els.cartBackdrop.hidden = false;
  if (els.cartDrawer) {
    els.cartDrawer.classList.add("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
  }
}

function closeCart() {
  if (els.cartDrawer) {
    els.cartDrawer.classList.remove("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
  }
  if (els.cartBackdrop) els.cartBackdrop.hidden = true;
}

function resetFilters() {
  state.search = "";
  state.gender = "todos";
  state.category = "todas";
  if (els.searchInput) els.searchInput.value = "";

  els.genderFilters?.querySelectorAll(".pill-filter").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.gender === "todos");
  });

  els.categoryFilters?.querySelectorAll(".pill-filter").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.category === "todas");
  });

  renderCatalog();
}

function bindEvents() {
  window.addEventListener("scroll", () => {
    els.header?.classList.toggle("is-scrolled", window.scrollY > 24);
  });

  els.btnFocusSearch?.addEventListener("click", () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => els.searchInput?.focus(), 350);
  });

  els.heroAddBtn?.addEventListener("click", () => {
    const prod = getProductById(state.heroProductId);
    if (!prod) return;
    const pres = prod.presentaciones[state.heroSizeIndex] || prod.presentaciones[0] || { ml: "50 ml", precio: prod.precioBase };
    addToCart(prod, pres);
  });

  els.heroWaBtn?.addEventListener("click", () => {
    const prod = getProductById(state.heroProductId);
    if (!prod) return;
    const pres = prod.presentaciones[state.heroSizeIndex] || prod.presentaciones[0] || { ml: "50 ml", precio: prod.precioBase };
    const msg = encodeURIComponent(
      `Hola *${BRAND_NAME}*, me interesa consultar disponibilidad de *${prod.nombre}* (${pres.ml} — ${formatCOP(pres.precio)}).`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener,noreferrer");
  });

  els.searchInput?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  els.genderFilters?.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-filter");
    if (!btn) return;
    state.gender = btn.dataset.gender;
    els.genderFilters.querySelectorAll(".pill-filter").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderCatalog();
  });

  els.categoryFilters?.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-filter");
    if (!btn) return;
    state.category = btn.dataset.category;
    els.categoryFilters.querySelectorAll(".pill-filter").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderCatalog();
  });

  els.resetFiltersBtn?.addEventListener("click", resetFilters);

  els.btnOpenCart?.addEventListener("click", openCart);
  els.btnCloseCart?.addEventListener("click", closeCart);
  els.cartBackdrop?.addEventListener("click", closeCart);

  els.btnClearCart?.addEventListener("click", () => {
    state.cart = [];
    renderCart();
  });

  els.btnCheckoutWhatsapp?.addEventListener("click", () => {
    if (state.cart.length === 0) return;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsappOrderMessage()}`, "_blank", "noopener,noreferrer");
  });
}

function initHeroParticles() {
  const canvas = document.getElementById("heroParticles");
  const hero = document.getElementById("hero");
  if (!canvas || !hero) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    const rect = hero.getBoundingClientRect();
    width = canvas.width = Math.max(1, Math.floor(rect.width));
    height = canvas.height = Math.max(1, Math.floor(rect.height));
  }

  function createParticles() {
    const count = Math.min(36, Math.max(14, Math.floor(width / 42)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      alpha: 0.15 + Math.random() * 0.45
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  createParticles();
  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
  requestAnimationFrame(tick);
}

function initHeroDepthOnScroll() {
  const heroSection = document.querySelector(".hero-section");
  const heroGrid = document.querySelector(".hero__grid");
  const heroVideoStage = document.querySelector(".hero-video-stage");

  if (!heroSection || (!heroGrid && !heroVideoStage)) return;

  let ticking = false;

  function updateDepth() {
    const heroHeight = heroSection.offsetHeight || window.innerHeight || 800;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const progress = Math.min(Math.max(scrollY / heroHeight, 0), 1);

    const gridScale = 1 - progress * 0.06;
    const gridTranslateY = progress * 36;
    const gridOpacity = 1 - progress * 0.45;

    const stageScale = 1 - progress * 0.04;
    const brightness = 1 - progress * 0.35;

    if (heroGrid) {
      heroGrid.style.transform = `translate3d(0, ${gridTranslateY.toFixed(1)}px, 0) scale(${gridScale.toFixed(4)})`;
      heroGrid.style.opacity = gridOpacity.toFixed(3);
    }

    if (heroVideoStage) {
      heroVideoStage.style.transform = `scale(${stageScale.toFixed(4)})`;
      heroVideoStage.style.filter = `brightness(${brightness.toFixed(3)})`;
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateDepth);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateDepth();
}

async function initCatalog() {
  if (catalogInitialized) return;
  catalogInitialized = true;

  if (els.currentYear) {
    els.currentYear.textContent = String(new Date().getFullYear());
  }
  bindEvents();
  initHeroParticles();
  initHeroDepthOnScroll();

  let rawList = PRODUCTOS_RESPALDO;
  try {
    const res = await fetch(`${JSON_URL}?v=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const lista = Array.isArray(data) ? data : data.productos;
      if (Array.isArray(lista) && lista.length > 0) {
        rawList = lista;
        state.actualizadoEn = data.actualizado_en || "";
      }
    }
  } catch (_) {
    // Si se abre en file:// sin servidor local, usa PRODUCTOS_RESPALDO
  }

  state.productos = rawList.map(normalizeProduct);
  const pool = getHeroPool();
  state.heroProductId = pool[0]?.id ?? state.productos[0]?.id ?? null;

  renderHero();
  renderCatalog();
  renderBestsellers();
  renderCart();
}

(() => {
  function injectPromoStyles() {
    if (document.getElementById("nuitPromoStyles")) return;

    const style = document.createElement("style");
    style.id = "nuitPromoStyles";
    style.textContent = `
      .nuit-promo-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(5, 5, 6, 0.84);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }
      .nuit-promo-backdrop.is-open {
        display: flex;
        animation: nuitPromoFadeIn 0.28s ease-out;
      }
      .nuit-promo-card {
        position: relative;
        width: 100%;
        max-width: 440px;
        padding: 28px 24px 24px;
        border-radius: 18px;
        background:
          radial-gradient(circle at top, rgba(212, 175, 55, 0.18), transparent 58%),
          linear-gradient(165deg, #161513 0%, #0b0b0c 100%);
        border: 1px solid rgba(212, 175, 55, 0.48);
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        color: #f6f1e7;
        text-align: center;
        font-family: "Montserrat", system-ui, sans-serif;
      }
      .nuit-promo-close {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 34px;
        height: 34px;
        border-radius: 999px;
        border: 1px solid rgba(212, 175, 55, 0.35);
        background: rgba(255, 255, 255, 0.04);
        color: #e5c46b;
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
        display: grid;
        place-items: center;
      }
      .nuit-promo-close:hover {
        background: rgba(212, 175, 55, 0.18);
      }
      .nuit-promo-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #e5c46b;
        background: rgba(212, 175, 55, 0.12);
        border: 1px solid rgba(212, 175, 55, 0.32);
      }
      .nuit-promo-title {
        margin: 14px 0 6px;
        font-family: "Cinzel", Georgia, serif;
        font-size: clamp(22px, 5vw, 28px);
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #ffffff;
      }
      .nuit-promo-highlight {
        margin: 12px 0 16px;
        padding: 14px 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(212, 175, 55, 0.24);
      }
      .nuit-promo-deal {
        display: block;
        font-family: "Cinzel", Georgia, serif;
        font-size: clamp(16px, 4.2vw, 20px);
        font-weight: 700;
        color: #f0cf75;
        letter-spacing: 0.04em;
      }
      .nuit-promo-sub {
        display: block;
        margin-top: 6px;
        font-size: 12px;
        color: #c9c1b2;
      }
      .nuit-promo-sub s {
        color: #8b8376;
        margin-right: 4px;
      }
      .nuit-promo-perks {
        list-style: none;
        margin: 0 0 20px;
        padding: 0;
        display: grid;
        gap: 8px;
        text-align: left;
        font-size: 12.5px;
        color: #dfd8ca;
      }
      .nuit-promo-perks li {
        display: flex;
        align-items: flex-start;
        gap: 8px;
      }
      .nuit-promo-perks li span {
        color: #e5c46b;
        font-weight: 700;
      }
      .nuit-promo-actions {
        display: grid;
        gap: 10px;
      }
      .nuit-promo-card .btn-pill-primary {
        width: 100%;
        min-height: 46px;
        border: none;
        border-radius: 999px;
        background: linear-gradient(135deg, #f1d27a 0%, #c59b37 100%);
        color: #111111;
        font-weight: 700;
        font-size: 13px;
        letter-spacing: 0.04em;
        cursor: pointer;
        box-shadow: 0 10px 24px rgba(197, 155, 55, 0.28);
      }
      .nuit-promo-secondary {
        width: 100%;
        min-height: 44px;
        border-radius: 999px;
        border: 1px solid rgba(212, 175, 55, 0.45);
        background: transparent;
        color: #f6f1e7;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .nuit-promo-secondary:hover {
        background: rgba(212, 175, 55, 0.14);
        color: #f0cf75;
      }
      @keyframes nuitPromoFadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }

  function buildPromoModal() {
    injectPromoStyles();
    if (document.getElementById("nuitComboPromoBackdrop")) return;

    const backdrop = document.createElement("div");
    backdrop.id = "nuitComboPromoBackdrop";
    backdrop.className = "nuit-promo-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "nuitPromoTitle");

    backdrop.innerHTML = `
      <div class="nuit-promo-card">
        <button type="button" class="nuit-promo-close" id="nuitPromoCloseBtn" aria-label="Cerrar anuncio">✕</button>
        <div class="nuit-promo-badge">✦ Oferta Relámpago · Cupos Limitados</div>
        <h2 class="nuit-promo-title" id="nuitPromoTitle">Combo Nuit</h2>
        <div class="nuit-promo-highlight">
          <span class="nuit-promo-deal">3 × $ 90.000</span>
          <span class="nuit-promo-sub">Antes <s>$ 105.000</s> · Ahorras $ 15.000 ($ 30.000 c/u)</span>
        </div>
        <ul class="nuit-promo-perks">
          <li><span>✓</span> Mezcla Diseñador, Árabes y Nicho a tu gusto</li>
          <li><span>✓</span> Alta fijación · Ideal para regalo o reventa</li>
          <li><span>✓</span> Envío y confirmación directa por WhatsApp</li>
        </ul>
        <div class="nuit-promo-actions">
          <button type="button" class="btn-pill-primary" id="nuitPromoWaBtn">
            Apartar mi combo por WhatsApp
          </button>
          <button type="button" class="nuit-promo-secondary" id="nuitPromoCatalogBtn">
            Explorar fragancias primero
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const closeModal = () => {
      backdrop.classList.remove("is-open");
    };

    const openModal = () => {
      backdrop.classList.add("is-open");
    };

    window.openNuitComboPromo = openModal;

    document.getElementById("nuitPromoCloseBtn")?.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });

    document.getElementById("nuitPromoWaBtn")?.addEventListener("click", () => {
      const text = encodeURIComponent(
        `Hola *${BRAND_NAME}*, quiero aprovechar la promoción *Trío Signature (3 x $ 90.000)*. ¿Me ayudas a elegir las fragancias?`
      );
      closeModal();
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    });

    document.getElementById("nuitPromoCatalogBtn")?.addEventListener("click", () => {
      closeModal();
      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    });

    window.setTimeout(openModal, 700);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initCatalog();
      buildPromoModal();
    });
  } else {
    initCatalog();
    buildPromoModal();
  }
})();