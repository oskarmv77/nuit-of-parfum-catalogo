(() => {
  const JSON_URL = './productos.json';
  const WHATSAPP_NUM = '573154260543';

  const gridEl = document.getElementById('gridCatalogo');
  const buscarEl = document.getElementById('inputBuscar');
  const catEl = document.getElementById('selectCategoria');
  const generoEl = document.getElementById('selectGenero');
  const ordenEl = document.getElementById('selectOrden');
  const limpiarEl = document.getElementById('btnLimpiar');
  const chipsAcordesEl = document.getElementById('chipsAcordes');
  const contadorEl = document.getElementById('contadorProductos');
  const fechaEl = document.getElementById('fechaActualizacion');
  const modalEl = document.getElementById('modalFragancia');
  const modalContenidoEl = document.getElementById('modalContenido');
  const logoMarcaEl = document.getElementById('logoMarca');
  const segButtons = document.querySelectorAll('.seg-btn[data-genero]');

  let productos = [];
  let acordeActivo = '';

  const formatoCOP = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  });

  if (logoMarcaEl) {
    logoMarcaEl.addEventListener('error', () => {
      logoMarcaEl.style.display = 'none';
    });
  }

  function sincronizarBotonesGenero() {
    const actual = String(generoEl.value || 'todos').toLowerCase();
    segButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.genero === actual);
    });
  }

  function normalizarAcordes(rawAcordes) {
    if (Array.isArray(rawAcordes)) {
      return rawAcordes.map((a) => String(a || '').trim()).filter(Boolean);
    }
    if (typeof rawAcordes === 'string') {
      return rawAcordes
        .split(/[,;|]+/)
        .map((a) => a.trim())
        .filter(Boolean);
    }
    return [];
  }

  function colorPorAcorde(acorde) {
    const n = acorde.toLowerCase();
    if (/(cítrico|citrico|bergamota|limón|limon|naranja|mandarina|toronja|pomelo)/.test(n)) return '#d9b44a';
    if (/(vainilla|caramelo|miel|dulce|chocolate|haba tonka|tonka|praliné|praline|coco)/.test(n)) return '#c98a5b';
    if (/(ámbar|ambar|resina|incienso|mirra|benjuí|benjui|oriental)/.test(n)) return '#b86b2d';
    if (/(madera|amaderado|cedro|sándalo|sandalo|vetiver|oud|agar|pachulí|pachuli|musgo)/.test(n)) return '#8c6239';
    if (/(floral|rosa|jazmín|jazmin|iris|violeta|lavanda|flor|neroli|ylang)/.test(n)) return '#b87693';
    if (/(acuático|acuatico|marino|fresco|ozónico|ozonico|menta|verde|té|te)/.test(n)) return '#4f8f8b';
    if (/(especiado|canela|pimienta|cardamomo|clavo|jengibre|nuez moscada)/.test(n)) return '#a84332';
    if (/(cuero|tabaco|ahumado|piel)/.test(n)) return '#6e473b';
    if (/(frutal|frutos|manzana|pera|frambuesa|fresa|piña|pina|durazno|mango|cereza)/.test(n)) return '#c45c65';
    return '#c8a25a';
  }

  function precioReferencia(p) {
    if (Array.isArray(p.tallas) && p.tallas.length > 0) {
      const precios = p.tallas.map((t) => Number(t.precio) || 0).filter((v) => v > 0);
      if (precios.length > 0) return Math.min(...precios);
    }
    return Number(p.precio) || 0;
  }

  function crearBloqueImagenAcordes(src, altText, classPrefix = 'modal') {
    if (!src) return null;

    const wrap = document.createElement('div');
    wrap.className = `${classPrefix}__acordes-img-wrap`;

    const img = document.createElement('img');
    img.className = `${classPrefix}__acordes-img`;
    img.src = src;
    img.alt = altText;
    img.loading = 'lazy';
    img.addEventListener('error', () => wrap.remove());

    wrap.appendChild(img);
    return wrap;
  }

  function llenarFiltros(lista) {
    const categorias = [...new Set(
      lista.map((p) => String(p.categoria || '').trim()).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, 'es'));

    catEl.innerHTML = '<option value="todas">Todas las categorías</option>';
    categorias.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      catEl.appendChild(opt);
    });

    const conteoAcordes = new Map();
    lista.forEach((p) => {
      normalizarAcordes(p.acordes).forEach((a) => {
        const key = a.toLowerCase();
        conteoAcordes.set(key, {
          label: a,
          count: (conteoAcordes.get(key)?.count || 0) + 1,
        });
      });
    });

    const topAcordes = [...conteoAcordes.values()]
      .sort((a, b) => b.count - a.count)
      .slice(0, 12);

    chipsAcordesEl.innerHTML = '';
    topAcordes.forEach(({ label }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `acorde-filter-btn${acordeActivo === label.toLowerCase() ? ' is-active' : ''}`;
      btn.textContent = label;
      btn.addEventListener('click', () => {
        const clave = label.toLowerCase();
        acordeActivo = acordeActivo === clave ? '' : clave;
        llenarFiltros(productos);
        actualizarVista();
      });
      chipsAcordesEl.appendChild(btn);
    });
  }

  function crearBloqueAcordes(acordes, limite = 6) {
    const lista = normalizarAcordes(acordes).slice(0, limite);
    const wrap = document.createElement('div');
    wrap.className = 'acordes-bars';

    if (lista.length === 0) return wrap;

    const anchos = [100, 82, 66, 52, 40, 30];
    lista.forEach((acorde, idx) => {
      const row = document.createElement('div');
      row.className = 'acorde-row';

      const lbl = document.createElement('span');
      lbl.className = 'acorde-row__label';
      lbl.title = acorde;
      lbl.textContent = acorde;

      const track = document.createElement('div');
      track.className = 'acorde-row__track';

      const fill = document.createElement('div');
      fill.className = 'acorde-row__fill';
      fill.style.width = `${anchos[idx] ?? 30}%`;
      fill.style.setProperty('--acorde-color', colorPorAcorde(acorde));

      track.appendChild(fill);
      row.append(lbl, track);
      wrap.appendChild(row);
    });

    return wrap;
  }

  function abrirModal(p) {
    const acordes = normalizarAcordes(p.acordes);
    const tallas = Array.isArray(p.tallas) ? p.tallas : [];
    const precioMin = precioReferencia(p);
    const msgWs = encodeURIComponent(
      `Hola Nuit Of Parfum, me interesa "${p.nombre}"${precioMin > 0 ? ` (desde ${formatoCOP.format(precioMin)})` : ''}.`
    );

    modalContenidoEl.innerHTML = '';

    const btnCerrar = document.createElement('button');
    btnCerrar.type = 'button';
    btnCerrar.className = 'modal__close';
    btnCerrar.setAttribute('aria-label', 'Cerrar');
    btnCerrar.textContent = '×';
    btnCerrar.addEventListener('click', () => modalEl.close());

    const grid = document.createElement('div');
    grid.className = 'modal__grid';

    if (p.imagen) {
      const img = document.createElement('img');
      img.className = 'modal__img';
      img.src = p.imagen;
      img.alt = p.nombre || 'Fragancia';
      img.addEventListener('error', () => img.remove());
      grid.appendChild(img);
    }

    const info = document.createElement('div');

    const cat = document.createElement('span');
    cat.className = 'card__cat';
    cat.textContent = `${p.genero || 'Unisex'} · ${p.categoria || 'General'}${p.agotado ? ' · Agotado' : ''}`;

    const titulo = document.createElement('h2');
    titulo.className = 'modal__title';
    titulo.textContent = p.nombre || 'Sin nombre';

    const desc = document.createElement('p');
    desc.className = 'modal__desc';
    desc.textContent = p.descripcion || 'Fragancia de la colección NUIT OF PARFUM.';

    info.append(cat, titulo, desc);

    const imgAcordesModal = crearBloqueImagenAcordes(
      p.imagen_acordes,
      `Acordes de ${p.nombre || 'fragancia'}`,
      'modal'
    );
    if (imgAcordesModal) {
      const subImgAcordes = document.createElement('h3');
      subImgAcordes.className = 'modal__subtitle';
      subImgAcordes.textContent = 'Ficha de Acordes';
      info.append(subImgAcordes, imgAcordesModal);
    }

    if (acordes.length > 0) {
      const subAcordes = document.createElement('h3');
      subAcordes.className = 'modal__subtitle';
      subAcordes.textContent = 'Acordes Principales';
      info.append(subAcordes, crearBloqueAcordes(acordes, 6));
    }

    const subPrecios = document.createElement('h3');
    subPrecios.className = 'modal__subtitle';
    subPrecios.textContent = 'Presentaciones y Precios';
    info.appendChild(subPrecios);

    if (tallas.length > 0) {
      const tallasWrap = document.createElement('div');
      tallasWrap.className = 'tallas-grid';
      tallas.forEach((t) => {
        const pill = document.createElement('span');
        pill.className = 'talla-pill';
        const mlTxt = t.ml ? `${t.ml}${/ml$/i.test(t.ml) ? '' : ' ml'} — ` : '';
        pill.textContent = `${mlTxt}${formatoCOP.format(Number(t.precio) || 0)}`;
        tallasWrap.appendChild(pill);
      });
      info.appendChild(tallasWrap);
    } else {
      const precioSolo = document.createElement('div');
      precioSolo.className = 'card__precio';
      precioSolo.textContent = formatoCOP.format(precioMin);
      info.appendChild(precioSolo);
    }

    const cta = document.createElement('a');
    cta.className = 'modal__cta';
    cta.href = `https://wa.me/${WHATSAPP_NUM}?text=${msgWs}`;
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.textContent = 'Pedir por WhatsApp';
    info.appendChild(cta);

    grid.appendChild(info);
    modalContenidoEl.append(btnCerrar, grid);

    if (typeof modalEl.showModal === 'function') {
      modalEl.showModal();
    }
  }

  function renderTarjeta(p) {
    const tallas = Array.isArray(p.tallas) ? p.tallas : [];
    const precioMin = precioReferencia(p);

    const card = document.createElement('article');
    card.className = `card${p.agotado ? ' card--agotado' : ''}`;
    card.addEventListener('click', () => abrirModal(p));

    if (p.agotado) {
      const badge = document.createElement('span');
      badge.className = 'card__badge card__badge--agotado';
      badge.textContent = 'Agotado';
      card.appendChild(badge);
    } else if (p.destacado) {
      const badge = document.createElement('span');
      badge.className = 'card__badge';
      badge.textContent = 'Destacado';
      card.appendChild(badge);
    }

    if (p.imagen) {
      const wrap = document.createElement('div');
      wrap.className = 'card__img-wrap';

      const img = document.createElement('img');
      img.className = 'card__img';
      img.src = p.imagen;
      img.alt = p.nombre || 'Fragancia';
      img.loading = 'lazy';
      img.addEventListener('error', () => wrap.remove());

      wrap.appendChild(img);
      card.appendChild(wrap);
    }

    const body = document.createElement('div');
    body.className = 'card__body';

    const metaTop = document.createElement('div');
    metaTop.className = 'card__meta-top';

    const cat = document.createElement('span');
    cat.className = 'card__cat';
    cat.textContent = p.categoria || 'General';

    const gen = document.createElement('span');
    gen.className = 'card__gen';
    gen.textContent = p.genero || 'Unisex';

    metaTop.append(cat, gen);

    const titulo = document.createElement('h2');
    titulo.className = 'card__title';
    titulo.textContent = p.nombre || 'Sin nombre';

    const desc = document.createElement('p');
    desc.className = 'card__desc';
    desc.textContent = p.descripcion || '';

    body.append(metaTop, titulo, desc);

    const footer = document.createElement('div');
    footer.className = 'card__footer';

    const precio = document.createElement('span');
    precio.className = 'card__precio';
    precio.textContent = tallas.length > 1
      ? `Desde ${formatoCOP.format(precioMin)}`
      : formatoCOP.format(precioMin);

    const tallasInfo = document.createElement('span');
    tallasInfo.className = 'card__tallas-count';
    tallasInfo.textContent = tallas.length > 0
      ? `${tallas.length} presentación${tallas.length === 1 ? '' : 'es'}`
      : 'Ver detalle';

    footer.append(precio, tallasInfo);
    body.appendChild(footer);
    card.appendChild(body);

    return card;
  }

  function actualizarVista() {
    const q = buscarEl.value.trim().toLowerCase();
    const cat = catEl.value;
    const gen = generoEl.value;
    const orden = ordenEl.value;

    const filtrados = productos.filter((p) => {
      const acordes = normalizarAcordes(p.acordes);
      const okCat = cat === 'todas' || String(p.categoria || '').trim() === cat;
      const okGen = gen === 'todos' || String(p.genero || '').toLowerCase() === gen.toLowerCase();
      const okAcorde = !acordeActivo || acordes.some((a) => a.toLowerCase() === acordeActivo);
      const texto = `${p.nombre || ''} ${p.descripcion || ''} ${p.categoria || ''} ${acordes.join(' ')}`.toLowerCase();
      const okQ = !q || texto.includes(q);
      return okCat && okGen && okAcorde && okQ;
    });

    filtrados.sort((a, b) => {
      if (orden === 'nombre-asc') {
        return String(a.nombre || '').localeCompare(String(b.nombre || ''), 'es');
      }
      if (orden === 'precio-asc') {
        return precioReferencia(a) - precioReferencia(b);
      }
      if (orden === 'precio-desc') {
        return precioReferencia(b) - precioReferencia(a);
      }
      return Number(Boolean(b.destacado)) - Number(Boolean(a.destacado));
    });

    gridEl.innerHTML = '';

    if (filtrados.length === 0) {
      gridEl.innerHTML = '<div class="empty">No se encontraron fragancias con ese filtro.</div>';
    } else {
      const frag = document.createDocumentFragment();
      filtrados.forEach((p) => frag.appendChild(renderTarjeta(p)));
      gridEl.appendChild(frag);
    }

    const filtroTxt = acordeActivo ? ` · Acorde: ${acordeActivo}` : '';
    contadorEl.textContent = `${filtrados.length} fragancia${filtrados.length === 1 ? '' : 's'}${filtroTxt}`;
  }

  async function init() {
    try {
      const res = await fetch(`${JSON_URL}?v=${Date.now()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      productos = Array.isArray(data) ? data : (data.productos || []);

      if (data.actualizado_en) {
        const dt = new Date(data.actualizado_en);
        if (!Number.isNaN(dt.getTime())) {
          fechaEl.textContent = `Actualizado: ${dt.toLocaleString('es-CO')}`;
        }
      } else {
        fechaEl.textContent = '';
      }

      llenarFiltros(productos);
      sincronizarBotonesGenero();
      actualizarVista();
    } catch (err) {
      console.error(err);
      gridEl.innerHTML = '<div class="empty">No se pudo cargar productos.json.</div>';
      fechaEl.textContent = '';
    }
  }

  function iniciarCarruselPromos() {
    const slides = Array.from(document.querySelectorAll('.promo-slide'));
    const dots = Array.from(document.querySelectorAll('.promo-dot'));
    const prevBtn = document.getElementById('promoPrev');
    const nextBtn = document.getElementById('promoNext');

    if (slides.length <= 1) return;

    let actual = 0;
    let intervalo = null;

    const mostrarSlide = (idx) => {
      actual = (idx + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === actual));
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === actual));
    };

    const reiniciarAuto = () => {
      clearInterval(intervalo);
      intervalo = setInterval(() => mostrarSlide(actual + 1), 4500);
    };

    prevBtn?.addEventListener('click', () => {
      mostrarSlide(actual - 1);
      reiniciarAuto();
    });

    nextBtn?.addEventListener('click', () => {
      mostrarSlide(actual + 1);
      reiniciarAuto();
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        mostrarSlide(Number(dot.dataset.slide || 0));
        reiniciarAuto();
      });
    });

    reiniciarAuto();
  }

  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) modalEl.close();
  });

  buscarEl.addEventListener('input', actualizarVista);
  catEl.addEventListener('change', actualizarVista);
  generoEl.addEventListener('change', () => {
    sincronizarBotonesGenero();
    actualizarVista();
  });
  ordenEl.addEventListener('change', actualizarVista);

  segButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      generoEl.value = btn.dataset.genero || 'todos';
      sincronizarBotonesGenero();
      actualizarVista();
    });
  });

  limpiarEl.addEventListener('click', () => {
    buscarEl.value = '';
    catEl.value = 'todas';
    generoEl.value = 'todos';
    ordenEl.value = 'destacados';
    acordeActivo = '';
    llenarFiltros(productos);
    sincronizarBotonesGenero();
    actualizarVista();
  });

  iniciarCarruselPromos();
  init();
})();