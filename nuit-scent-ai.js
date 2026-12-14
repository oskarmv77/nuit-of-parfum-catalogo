(() => {
  const STORAGE_KEY = "nuit_scent_ai_session_v1";
  const ENDPOINT_URL = "/api/nuit-scent-ai";
  const AVATAR_IMAGE_URL = "img/avatar-nuit.png";

  const GUIDED_FLOW = [
    {
      key: "familia",
      question:
        "Bienvenido a NUIT PERFUMERÍA. Soy **NUIT SCENT AI**, tu asesor olfativo personal. Para comenzar, ¿qué familia aromática o estilo prefieres hoy?",
      options: [
        "Cítrico y fresco",
        "Amaderado y elegante",
        "Árabe, oud o especiado",
        "Dulce, vainilla o gourmand"
      ]
    },
    {
      key: "clima",
      question:
        "Excelente elección. ¿Cómo es el clima y el entorno donde usarás la fragancia (o en qué ciudad/clima te encuentras)?",
      options: [
        "Clima cálido o húmedo",
        "Clima templado o brisa suave",
        "Clima fresco o noche",
        "Espacios cerrados / oficina"
      ]
    },
    {
      key: "ocasionHorario",
      question:
        "¿En qué ocasión y horario buscas lucir esta fragancia?",
      options: [
        "Uso diario · Día",
        "Cita o salida · Noche",
        "Eventos especiales",
        "Todo terreno (día y noche)"
      ]
    },
    {
      key: "estelaPresupuesto",
      question:
        "Por último, ¿qué duración/proyección buscas y en qué rango de presupuesto te gustaría moverte?",
      options: [
        "Alta proyección · Hasta $50.000",
        "Equilibrada · Hasta $120.000",
        "Estela intensa · Más de $120.000",
        "Sin límite, priorizar aroma"
      ]
    }
  ];

  function formatMoneyCOP(amount) {
    const n = Number(amount || 0);
    return "$ " + n.toLocaleString("es-CO");
  }

  function normalizeCatalogItems(rawList) {
    if (!Array.isArray(rawList)) return [];
    return rawList.map((p) => {
      const presentations = Array.isArray(p.presentaciones) && p.presentaciones.length
        ? p.presentaciones
        : Array.isArray(p.tallas) && p.tallas.length
          ? p.tallas.map((t) => ({
              ml: /ml$/i.test(String(t.ml || "").trim())
                ? String(t.ml).trim()
                : `${String(t.ml || "50").trim()} ml`,
              precio: Number(t.precio ?? p.precio ?? 0)
            }))
          : [{ ml: "50 ml", precio: Number(p.precio ?? p.precioBase ?? 0) }];

      return {
        id: String(p.id ?? p.nombre ?? Math.random()),
        nombre: String(p.nombre || "Fragancia").trim(),
        categoria: String(p.categoria || "Perfumería").trim(),
        genero: String(p.genero || "unisex").trim(),
        agotado: Boolean(p.agotado),
        precioBase: Number(presentations[0]?.precio ?? p.precioBase ?? p.precio ?? 0),
        presentaciones,
        acordes: Array.isArray(p.acordes) ? p.acordes : [],
        descripcion: String(p.descripcion || "").trim(),
        imagen: String(p.imagen || p.imagenAcordes || "img/logo8.png").trim()
      };
    });
  }

  async function loadLiveCatalog() {
    const paths = [
      `productos.json?v=${Date.now()}`,
      `./productos.json?v=${Date.now()}`,
      `/productos.json?v=${Date.now()}`
    ];

    for (const url of paths) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data)
            ? data
            : Array.isArray(data?.productos)
              ? data.productos
              : Array.isArray(data?.items)
                ? data.items
                : [];
          if (list.length) {
            return normalizeCatalogItems(list);
          }
        }
      } catch (_) {}
    }

    if (Array.isArray(window.PRODUCTOS_RESPALDO) && window.PRODUCTOS_RESPALDO.length) {
      return normalizeCatalogItems(window.PRODUCTOS_RESPALDO);
    }

    const domCards = Array.from(document.querySelectorAll(".product-card"));
    if (domCards.length) {
      return domCards.map((card, idx) => {
        const title = card.querySelector(".product-card__title")?.textContent?.trim() || `Fragancia ${idx + 1}`;
        const metaParts = (card.querySelector(".product-card__meta")?.textContent || "")
          .split("·")
          .map((s) => s.trim());
        const notes = card.querySelector(".product-card__notes")?.textContent?.trim() || "";
        const priceTxt = card.querySelector(".product-card__price")?.textContent?.replace(/[^\d]/g, "") || "35000";
        const mlTxt = card.querySelector(".product-card__ml")?.textContent?.trim() || "50 ml";
        const imgSrc = card.querySelector(".product-card__img")?.getAttribute("src") || "img/logo8.png";
        const statusTxt = (card.querySelector(".product-card__status")?.textContent || "").toLowerCase();

        return {
          id: card.getAttribute("data-product-id") || String(idx + 1),
          nombre: title,
          categoria: metaParts[0] || "Perfumería",
          genero: metaParts[1] || "unisex",
          agotado: statusTxt.includes("agotado"),
          precioBase: Number(priceTxt || 35000),
          presentaciones: [{ ml: mlTxt, precio: Number(priceTxt || 35000) }],
          acordes: notes ? notes.split(/[,·]/).map((n) => n.trim()).filter(Boolean) : [],
          descripcion: notes,
          imagen: imgSrc
        };
      });
    }

    return [];
  }

  function scoreLocalRecommendations(catalog, profile, userText = "") {
    const available = catalog.filter((item) => !item.agotado);
    const query = `${Object.values(profile).join(" ")} ${userText}`.toLowerCase();

    const keywords = query
      .split(/[\s,·.;:()]+/)
      .map((w) => w.trim())
      .filter((w) => w.length >= 3);

    const scored = available.map((item) => {
      const haystack = [
        item.nombre,
        item.categoria,
        item.genero,
        item.descripcion,
        ...(item.acordes || [])
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      for (const kw of keywords) {
        if (haystack.includes(kw)) score += 3;
      }

      if (query.includes("árabe") || query.includes("arabe") || query.includes("oud")) {
        if (item.categoria.toLowerCase().includes("árabe") || haystack.includes("oud") || haystack.includes("ámbar")) {
          score += 5;
        }
      }
      if (query.includes("cítrico") || query.includes("citrico") || query.includes("fresco") || query.includes("cálido")) {
        if (haystack.includes("cítric") || haystack.includes("bergam") || haystack.includes("fresc") || haystack.includes("té")) {
          score += 4;
        }
      }
      if (query.includes("dulce") || query.includes("vainilla") || query.includes("gourmand")) {
        if (haystack.includes("vainilla") || haystack.includes("dulce") || haystack.includes("frutal") || haystack.includes("cremos")) {
          score += 4;
        }
      }
      if (query.includes("noche") || query.includes("evento")) {
        if (item.categoria.toLowerCase().includes("nicho") || haystack.includes("mader") || haystack.includes("especia")) {
          score += 3;
        }
      }

      if (query.includes("hasta $50.000") && item.precioBase <= 50000) score += 4;
      if (query.includes("hasta $120.000") && item.precioBase <= 120000) score += 3;
      if (query.includes("más de $120.000") && item.precioBase > 120000) score += 4;

      const acordesTxt = item.acordes.length ? item.acordes.slice(0, 3).join(", ") : item.categoria;
      const motivo = `Compatible con tu preferencia (${profile.familia || "selección personalizada"}), ideal para ${
        profile.ocasionHorario || "uso versátil"
      } y acorde a tu presupuesto (${formatMoneyCOP(item.precioBase)}).`;

      return {
        product: item,
        score,
        duracionEstimada: item.categoria.toLowerCase().includes("nicho") ? "8–12 hrs" : "6–9 hrs",
        proyeccionEstimada: item.categoria.toLowerCase().includes("árabe") ? "Alta" : "Moderada a alta",
        motivo: `${motivo} Notas clave: ${acordesTxt}.`
      };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3);
  }

  function avatarVisualMarkup(size = 54) {
    return `
      <span class="nsai-avatar-media" style="width:${size}px;height:${size}px;">
        <img
          src="${AVATAR_IMAGE_URL}"
          alt="Asesor NUIT SCENT AI"
          class="nsai-avatar-photo"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />
        <svg class="nsai-avatar-svg" viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="nsaiGoldGrad" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F3D97E"/>
              <stop offset="50%" stop-color="#D4AF37"/>
              <stop offset="100%" stop-color="#9E7918"/>
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="30" fill="#121216" stroke="url(#nsaiGoldGrad)" stroke-width="1.6"/>
          <circle cx="15" cy="18" r="1.4" fill="#F3D97E"/>
          <circle cx="49" cy="16" r="1.2" fill="#D4AF37"/>
          <path d="M14 57C15.5 46.5 22.5 42 32 42C41.5 42 48.5 46.5 50 57" fill="#1B1B22" stroke="url(#nsaiGoldGrad)" stroke-width="1.4"/>
          <path d="M26 42L32 51L38 42" stroke="url(#nsaiGoldGrad)" stroke-width="1.4" stroke-linejoin="round"/>
          <path d="M29 44.5L32 46.2L35 44.5L35 47.5L32 45.8L29 47.5Z" fill="url(#nsaiGoldGrad)"/>
          <rect x="28.5" y="35" width="7" height="7" rx="3" fill="#E8C9A8"/>
          <path d="M22 25C22 18.8 26.4 14.5 32 14.5C37.6 14.5 42 18.8 42 25V27.5C42 33.2 37.6 37.5 32 37.5C26.4 37.5 22 33.2 22 27.5V25Z" fill="#F1D5B8"/>
          <path d="M21 25C20.5 17 25.5 11.5 33 11.5C39.5 11.5 43.5 16 43 24.5C41.2 20.5 38.5 18.5 34.5 18.5C29.5 18.5 25.5 20.2 21 25Z" fill="#0B0B0E" stroke="url(#nsaiGoldGrad)" stroke-width="1"/>
          <rect x="24" y="24" width="6.8" height="4.6" rx="2" stroke="url(#nsaiGoldGrad)" stroke-width="1.3" fill="rgba(212,175,55,0.08)"/>
          <rect x="33.2" y="24" width="6.8" height="4.6" rx="2" stroke="url(#nsaiGoldGrad)" stroke-width="1.3" fill="rgba(212,175,55,0.08)"/>
          <line x1="30.8" y1="26.2" x2="33.2" y2="26.2" stroke="url(#nsaiGoldGrad)" stroke-width="1.3"/>
          <circle cx="27.4" cy="26.3" r="1.1" fill="#111114"/>
          <circle cx="36.6" cy="26.3" r="1.1" fill="#111114"/>
          <path d="M29.2 32.2C30.8 33.5 33.2 33.5 34.8 32.2" stroke="#8C5E3C" stroke-width="1.3" stroke-linecap="round"/>
          <rect x="44" y="43" width="9" height="11" rx="2" fill="#0E0E12" stroke="url(#nsaiGoldGrad)" stroke-width="1.2"/>
          <rect x="46.8" y="40.2" width="3.4" height="2.8" fill="url(#nsaiGoldGrad)"/>
        </svg>
      </span>
    `;
  }

  class NuitScentAI {
    constructor() {
      this.catalog = [];
      this.isOpen = false;
      this.state = this.loadSessionState();
      this.buildDOM();
      this.bindEvents();
      this.initData();
    }

    loadSessionState() {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.messages) && parsed.messages.length) {
            return parsed;
          }
        }
      } catch (_) {}

      return {
        stepIndex: 0,
        profile: {},
        messages: [
          {
            role: "assistant",
            text: GUIDED_FLOW[0].question,
            options: GUIDED_FLOW[0].options,
            recommendations: []
          }
        ]
      };
    }

    saveSessionState() {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (_) {}
    }

    async initData() {
      this.catalog = await loadLiveCatalog();
      this.renderMessages();
    }

    buildDOM() {
      this.root = document.createElement("div");
      this.root.className = "nsai-root";
      this.root.innerHTML = `
        <div class="nsai-launcher-wrap" id="nsaiLauncher">
          <div class="nsai-welcome-bubble" id="nsaiWelcomeBubble" role="button" tabindex="0">
            <strong>NUIT SCENT AI</strong>
            Encuentra tu fragancia ideal con NUIT AI
          </div>
          <button type="button" class="nsai-avatar-btn" id="nsaiOpenBtn" aria-label="Abrir NUIT SCENT AI">
            <span class="nsai-pulse-indicator" aria-hidden="true"></span>
            ${avatarVisualMarkup(56)}
          </button>
        </div>

        <section class="nsai-window" id="nsaiWindow" aria-label="Asesor virtual NUIT SCENT AI" aria-hidden="true">
          <header class="nsai-header">
            <div class="nsai-advisor-meta">
              <div class="nsai-mini-avatar">${avatarVisualMarkup(36)}</div>
              <div class="nsai-title-group">
                <h3>NUIT SCENT AI</h3>
                <div class="nsai-status">
                  <span class="nsai-status-dot"></span>
                  <span>Perfumista Virtual · En línea</span>
                </div>
              </div>
            </div>
            <div class="nsai-header-actions">
              <button type="button" class="nsai-icon-btn" id="nsaiResetBtn" title="Reiniciar asesoría" aria-label="Reiniciar asesoría">↺</button>
              <button type="button" class="nsai-icon-btn" id="nsaiCloseBtn" title="Minimizar" aria-label="Minimizar asesor">✕</button>
            </div>
          </header>

          <div class="nsai-messages" id="nsaiMessages" aria-live="polite"></div>

          <div class="nsai-options" id="nsaiOptions"></div>

          <form class="nsai-form" id="nsaiForm">
            <input
              type="text"
              class="nsai-input"
              id="nsaiInput"
              placeholder="Escribe tus gustos, clima, ocasión o perfume favorito..."
              autocomplete="off"
            />
            <button type="submit" class="nsai-send-btn" aria-label="Enviar mensaje">➤</button>
          </form>
        </section>
      `;

      document.body.appendChild(this.root);

      this.launcherEl = this.root.querySelector("#nsaiLauncher");
      this.bubbleEl = this.root.querySelector("#nsaiWelcomeBubble");
      this.openBtn = this.root.querySelector("#nsaiOpenBtn");
      this.windowEl = this.root.querySelector("#nsaiWindow");
      this.closeBtn = this.root.querySelector("#nsaiCloseBtn");
      this.resetBtn = this.root.querySelector("#nsaiResetBtn");
      this.messagesEl = this.root.querySelector("#nsaiMessages");
      this.optionsEl = this.root.querySelector("#nsaiOptions");
      this.formEl = this.root.querySelector("#nsaiForm");
      this.inputEl = this.root.querySelector("#nsaiInput");
    }

    toggleWindow(open) {
      this.isOpen = typeof open === "boolean" ? open : !this.isOpen;
      this.windowEl.classList.toggle("is-open", this.isOpen);
      this.windowEl.setAttribute("aria-hidden", String(!this.isOpen));
      this.launcherEl.style.display = this.isOpen ? "none" : "flex";
      if (this.isOpen) {
        this.renderMessages();
        setTimeout(() => this.inputEl?.focus(), 180);
      }
    }

    resetSession() {
      sessionStorage.removeItem(STORAGE_KEY);
      this.state = {
        stepIndex: 0,
        profile: {},
        messages: [
          {
            role: "assistant",
            text: GUIDED_FLOW[0].question,
            options: GUIDED_FLOW[0].options,
            recommendations: []
          }
        ]
      };
      this.saveSessionState();
      this.renderMessages();
    }

    focusProductInStore(productId) {
      this.toggleWindow(false);
      const target = document.querySelector(`[data-product-id="${productId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.add("is-highlighted");
        setTimeout(() => target.classList.remove("is-highlighted"), 1800);
        return;
      }

      const catalogSection = document.getElementById("catalogo");
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: "smooth" });
      }
    }

    hydrateRecommendations(rawRecs, userText) {
      const available = this.catalog.filter((p) => !p.agotado);
      const byId = new Map(available.map((p) => [String(p.id), p]));
      const byName = new Map(available.map((p) => [p.nombre.toLowerCase(), p]));

      const resolved = [];
      if (Array.isArray(rawRecs)) {
        for (const rec of rawRecs) {
          const match =
            byId.get(String(rec.id)) ||
            byName.get(String(rec.nombre || "").toLowerCase());
          if (match && !resolved.some((r) => String(r.product.id) === String(match.id))) {
            resolved.push({
              product: match,
              duracionEstimada: rec.duracionEstimada || "6–9 hrs",
              proyeccionEstimada: rec.proyeccionEstimada || "Moderada a alta",
              motivo:
                rec.motivo ||
                "Seleccionada por su perfil aromático y disponibilidad en nuestro catálogo."
            });
          }
        }
      }

      if (resolved.length < 3) {
        const fallbackList = scoreLocalRecommendations(this.catalog, this.state.profile, userText);
        for (const fb of fallbackList) {
          if (resolved.length >= 3) break;
          if (!resolved.some((r) => String(r.product.id) === String(fb.product.id))) {
            resolved.push(fb);
          }
        }
      }

      return resolved.slice(0, 3);
    }

    async handleUserInput(text) {
      const clean = String(text || "").trim();
      if (!clean) return;

      this.state.messages.push({ role: "user", text: clean });

      const currentStep = GUIDED_FLOW[this.state.stepIndex];
      if (currentStep) {
        this.state.profile[currentStep.key] = clean;
      }

      const nextIndex = this.state.stepIndex + 1;
      const shouldRecommendNow = nextIndex >= GUIDED_FLOW.length || /recomienda|sugiere|perfume|fragancia|top 3|listo/i.test(clean);

      if (!shouldRecommendNow && nextIndex < GUIDED_FLOW.length) {
        this.state.stepIndex = nextIndex;
        const nextQuestion = GUIDED_FLOW[nextIndex];
        this.state.messages.push({
          role: "assistant",
          text: nextQuestion.question,
          options: nextQuestion.options,
          recommendations: []
        });
        this.saveSessionState();
        this.renderMessages();
        return;
      }

      if (!this.catalog.length) {
        this.catalog = await loadLiveCatalog();
      }

      this.state.stepIndex = GUIDED_FLOW.length;
      const loadingMsgIndex =
        this.state.messages.push({
          role: "assistant",
          text: "Analizando tus preferencias olfativas y la disponibilidad real de NUIT PERFUMERÍA...",
          options: [],
          recommendations: []
        }) - 1;
      this.renderMessages();

      try {
        const apiMessages = this.state.messages
          .filter((_, idx) => idx !== loadingMsgIndex)
          .map((m) => ({ role: m.role, content: m.text }));

        const res = await fetch(ENDPOINT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: apiMessages,
            profile: this.state.profile,
            catalog: this.catalog
          })
        });

        if (!res.ok) throw new Error("API unavailable");
        const data = await res.json();
        const recs = this.hydrateRecommendations(data.recommendations, clean);

        this.state.messages[loadingMsgIndex] = {
          role: "assistant",
          text:
            data.reply ||
            "Estas son las 3 fragancias disponibles que mejor encajan con lo que buscas:",
          options:
            Array.isArray(data.quickOptions) && data.quickOptions.length
              ? data.quickOptions
              : ["Ver otras opciones", "Reiniciar asesoría"],
          recommendations: recs
        };
      } catch (_) {
        const recs = scoreLocalRecommendations(this.catalog, this.state.profile, clean);
        this.state.messages[loadingMsgIndex] = {
          role: "assistant",
          text: "Según tu perfil y nuestras existencias actuales, estas son las 3 fragancias más compatibles:",
          options: ["Ver otras opciones", "Reiniciar asesoría"],
          recommendations: recs
        };
      }

      this.saveSessionState();
      this.renderMessages();
    }

    renderMessages() {
      this.messagesEl.innerHTML = "";
      let latestOptions = [];

      for (const msg of this.state.messages) {
        const bubble = document.createElement("div");
        bubble.className = `nsai-msg nsai-msg--${msg.role === "user" ? "user" : "ai"}`;
        bubble.textContent = msg.text.replace(/\*\*/g, "");
        this.messagesEl.appendChild(bubble);

        if (Array.isArray(msg.recommendations) && msg.recommendations.length) {
          const listWrap = document.createElement("div");
          listWrap.className = "nsai-recs";

          for (const rec of msg.recommendations) {
            const prod = rec.product;
            const firstPres = prod.presentaciones?.[0] || { ml: "50 ml", precio: prod.precioBase };
            const notas = Array.isArray(prod.acordes) && prod.acordes.length
              ? prod.acordes.join(" · ")
              : prod.descripcion || "Notas seleccionadas de la casa";

            const card = document.createElement("article");
            card.className = "nsai-rec-card";
            card.innerHTML = `
              <img src="${prod.imagen}" alt="${prod.nombre}" class="nsai-rec-card__img" loading="lazy" />
              <div>
                <div class="nsai-rec-card__top">
                  <h4 class="nsai-rec-card__name">${prod.nombre}</h4>
                  <span class="nsai-rec-card__price">${formatMoneyCOP(firstPres.precio)}</span>
                </div>
                <div class="nsai-rec-card__meta">
                  ${prod.categoria} · ${prod.genero} · ${firstPres.ml} · Disponible
                </div>
                <div class="nsai-rec-card__specs">
                  <strong>Notas:</strong> ${notas}<br/>
                  <strong>Duración:</strong> ${rec.duracionEstimada} · <strong>Proyección:</strong> ${rec.proyeccionEstimada}
                </div>
                <p class="nsai-rec-card__reason">${rec.motivo}</p>
                <div class="nsai-rec-card__actions">
                  <button type="button" class="nsai-btn-gold" data-action="view" data-id="${prod.id}">
                    Ver fragancia
                  </button>
                  <button type="button" class="nsai-btn-ghost" data-action="bag" data-id="${prod.id}">
                    Agregar a la bolsa
                  </button>
                </div>
              </div>
            `;

            card.querySelector('[data-action="view"]')?.addEventListener("click", () => {
              this.focusProductInStore(prod.id);
            });

            card.querySelector('[data-action="bag"]')?.addEventListener("click", () => {
              if (typeof window.addToCart === "function") {
                window.addToCart(prod, firstPres);
                this.toggleWindow(false);
              } else {
                this.focusProductInStore(prod.id);
              }
            });

            listWrap.appendChild(card);
          }

          this.messagesEl.appendChild(listWrap);
        }

        if (Array.isArray(msg.options)) {
          latestOptions = msg.options;
        }
      }

      this.optionsEl.innerHTML = "";
      for (const opt of latestOptions) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "nsai-chip";
        chip.textContent = opt;
        chip.addEventListener("click", () => {
          if (opt === "Reiniciar asesoría") {
            this.resetSession();
            return;
          }
          if (opt === "Ver otras opciones") {
            this.state.stepIndex = 0;
            this.handleUserInput("Muéstrame otras 3 opciones distintas de tu catálogo");
            return;
          }
          this.handleUserInput(opt);
        });
        this.optionsEl.appendChild(chip);
      }

      this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
    }

    bindEvents() {
      this.openBtn?.addEventListener("click", () => this.toggleWindow(true));
      this.bubbleEl?.addEventListener("click", () => this.toggleWindow(true));
      this.bubbleEl?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.toggleWindow(true);
        }
      });
      this.closeBtn?.addEventListener("click", () => this.toggleWindow(false));
      this.resetBtn?.addEventListener("click", () => this.resetSession());

      this.formEl?.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = this.inputEl.value;
        this.inputEl.value = "";
        this.handleUserInput(val);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.nuitScentAI = new NuitScentAI();
    });
  } else {
    window.nuitScentAI = new NuitScentAI();
  }
})();