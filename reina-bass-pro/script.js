/* REINA BASS PRO — comportamiento común (carrito, filtros, pestañas, formulario) */
(function () {
  "use strict";

  /* ---------- Utilidades ---------- */
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Año del pie ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Aviso (toast de Bootstrap) ----------
     Se muestra 2,4 s al añadir un producto. Si el JS de Bootstrap no estuviera
     cargado, el aviso se muestra igualmente con la clase .show. */
  var toast = $("[data-toast]");
  var toastTexto = toast && $("[data-toast-text]", toast);
  var toastTimer;
  function showToast(msg) {
    if (!toast || !toastTexto) return;
    toastTexto.textContent = msg;
    // Bootstrap se busca al mostrar el aviso (no al cargar), así no importa el orden de los <script>
    if (window.bootstrap) {
      // 6 s visible: tiempo suficiente para leerlo (WCAG 2.2.1); también se puede cerrar con su botón
      window.bootstrap.Toast.getOrCreateInstance(toast, { delay: 6000 }).show();
    } else {
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 6000);
    }
  }

  /* ---------- Carrito ----------
     Se guarda la lista de productos (nombre, precio, cantidad y foto) para que la
     página de pago (pago.html) pueda mostrar el resumen del pedido.
     El contador de la cabecera es la suma de las unidades. */
  var CLAVE_CARRITO = "rbp-cart-items";
  var MAX_UNIDADES = 99;

  // Lee el carrito y descarta cualquier dato que no tenga la forma esperada
  function leerCarrito() {
    var datos;
    try { datos = JSON.parse(store.get(CLAVE_CARRITO) || "[]"); } catch (e) { datos = []; }
    if (!Array.isArray(datos)) return [];
    return datos.filter(function (i) {
      return i && typeof i.nombre === "string" && i.nombre !== "" &&
        typeof i.precio === "number" && isFinite(i.precio) && i.precio >= 0 &&
        typeof i.cantidad === "number" && i.cantidad >= 1;
    }).map(function (i) {
      return {
        nombre: i.nombre.slice(0, 120),
        precio: i.precio,
        cantidad: Math.min(MAX_UNIDADES, Math.floor(i.cantidad)),
        img: typeof i.img === "string" && /^img\/[\w.-]+$/.test(i.img) ? i.img : ""
      };
    });
  }
  function contarUnidades(items) {
    return items.reduce(function (n, i) { return n + i.cantidad; }, 0);
  }
  function renderCart() {
    var unidades = contarUnidades(leerCarrito());
    $$("[data-cart-count]").forEach(function (el) {
      el.textContent = unidades;
      el.hidden = unidades === 0;
    });
  }
  function guardarCarrito(items) {
    store.set(CLAVE_CARRITO, JSON.stringify(items));
    renderCart();
  }
  renderCart();

  // Acceso al carrito para la página de pago (js/pago.js)
  window.rbpCarrito = {
    leer: leerCarrito,
    guardar: guardarCarrito,
    vaciar: function () { guardarCarrito([]); }
  };

  // Animación "pop" del contador del carrito (keyframes "pop" en style.css)
  function popBadge() {
    $$("[data-cart-count]").forEach(function (el) {
      el.classList.remove("icon-btn__badge--pop");
      void el.offsetWidth; // fuerza un reflow para poder reiniciar la animación
      el.classList.add("icon-btn__badge--pop");
      el.addEventListener("animationend", function () { el.classList.remove("icon-btn__badge--pop"); }, { once: true });
    });
  }

  // Precio del producto: se lee de su propia tarjeta o ficha (el rebajado si hay oferta)
  function precioDeTexto(texto) {
    var m = /(\d+(?:[.,]\d{1,2})?)/.exec(texto || "");
    return m ? parseFloat(m[1].replace(",", ".")) : 0;
  }
  function datosDelProducto(btn) {
    var zona = btn.closest(".card, .product-info") || btn.parentNode;
    var precio = zona.querySelector(".price__now") || zona.querySelector(".price");
    var articulo = btn.closest("article");
    var foto = articulo && articulo.querySelector("img");
    return {
      nombre: btn.getAttribute("data-name") || "Producto",
      precio: precioDeTexto(precio && precio.textContent),
      img: foto ? foto.getAttribute("src") : ""
    };
  }

  // Delegación de eventos: así también funcionan los botones creados por JS (js/novedad.js)
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-add]");
    if (!btn) return;
    var qty = 1;
    var src = btn.getAttribute("data-qty-source");
    if (src) { qty = parseInt(($(src) || {}).textContent, 10) || 1; }

    var producto = datosDelProducto(btn);
    var items = leerCarrito();
    var existente = items.filter(function (i) { return i.nombre === producto.nombre; })[0];
    if (existente) {
      existente.cantidad = Math.min(MAX_UNIDADES, existente.cantidad + qty);
    } else {
      items.push({ nombre: producto.nombre, precio: producto.precio, cantidad: Math.min(MAX_UNIDADES, qty), img: producto.img });
    }
    guardarCarrito(items);
    popBadge();
    showToast(qty + " × " + producto.nombre + " añadido al carrito");
  });

  /* ---------- Selector de cantidad (ficha de producto) ---------- */
  var qtyOut = $("#qty");
  if (qtyOut) {
    $$("[data-qty]").forEach(function (b) {
      b.addEventListener("click", function () {
        var n = (parseInt(qtyOut.textContent, 10) || 1) + parseInt(b.getAttribute("data-qty"), 10);
        qtyOut.textContent = Math.min(20, Math.max(1, n));
      });
    });
  }

  /* ---------- Pestañas (ficha de producto) ---------- */
  var tabs = $$('[role="tab"]');
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        $("#" + t.getAttribute("aria-controls")).hidden = !on;
      });
    });
  });

  /* ---------- Listado: filtros, orden y búsqueda ---------- */
  var list = $("#products");
  if (list) {
    var cards = $$(".card", list);
    var priceMax = $("#price-max");
    var priceOut = $("#price-out");
    var onlyOffers = $("#only-offers");
    var sort = $("#sort");
    var count = $("#count");
    var empty = $("#empty");
    var params = new URLSearchParams(window.location.search);
    var query = (params.get("q") || "").trim().toLowerCase();
    if (params.get("oferta") === "1" && onlyOffers) onlyOffers.checked = true;

    // Enlaces del menú: categoria.html?tipo=cana o ?marca=Major marcan ese filtro al entrar
    var filtroPorParametro = { tipo: "type", marca: "brand" };
    Object.keys(filtroPorParametro).forEach(function (param) {
      var valor = params.get(param);
      if (!valor) return;
      $$('input[name="' + filtroPorParametro[param] + '"]').forEach(function (casilla) {
        if (casilla.value === valor) casilla.checked = true;
      });
    });

    var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
    var checked = function (name) { return $$('input[name="' + name + '"]:checked').map(function (i) { return i.value; }); };

    function apply() {
      var types = checked("type");
      var brands = checked("brand");
      var max = parseFloat(priceMax.value);
      var shown = 0;
      priceOut.textContent = max + " €";

      cards.forEach(function (c) {
        var ok =
          (!types.length || types.indexOf(c.dataset.type) > -1) &&
          (!brands.length || brands.indexOf(c.dataset.brand) > -1) &&
          parseFloat(c.dataset.price) <= max &&
          (!onlyOffers.checked || c.dataset.offer === "1") &&
          (!query || norm(c.dataset.name + " " + c.dataset.brand).indexOf(norm(query)) > -1);
        c.hidden = !ok;
        if (ok) shown++;
      });

      var by = sort.value;
      var sorted = cards.slice().sort(function (a, b) {
        if (by === "price-asc") return a.dataset.price - b.dataset.price;
        if (by === "price-desc") return b.dataset.price - a.dataset.price;
        if (by === "name") return a.dataset.name.localeCompare(b.dataset.name, "es");
        return a.dataset.order - b.dataset.order;
      });
      sorted.forEach(function (c) { list.appendChild(c); });

      count.textContent = shown;
      empty.classList.toggle("empty--visible", shown === 0);
    }

    $$(".filters input, #sort").forEach(function (el) { el.addEventListener("input", apply); });
    var reset = $("[data-reset]");
    if (reset) {
      reset.addEventListener("click", function () {
        $$(".filters input[type=checkbox]").forEach(function (i) { i.checked = false; });
        priceMax.value = priceMax.max;
        sort.value = "default";
        query = "";
        apply();
      });
    }
    apply();
  }

  /* ---------- Formularios (Netlify Forms) ---------- */
  // Envía cualquier <form data-netlify-form> sin recargar la página y muestra el resultado
  $$("[data-netlify-form]").forEach(function (form) {
    var status = $('[data-status-for="' + form.name + '"]');
    function say(text, ok) {
      if (!status) return;
      status.textContent = text;
      status.classList.toggle("form__status--ok", ok);
      status.classList.toggle("form__status--error", !ok);
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var body = new URLSearchParams(new FormData(form)).toString();
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
        .then(function (r) {
          if (!r.ok) throw new Error("fallo");
          form.reset();
          updateCounters();
          say(form.name === "contacto"
            ? "¡Mensaje enviado! Te responderemos lo antes posible."
            : "¡Gracias! Te has suscrito correctamente.", true);
        })
        .catch(function () {
          say("No se pudo enviar ahora mismo. Inténtalo de nuevo más tarde.", false);
        });
    });
    form.addEventListener("reset", function () {
      if (status) status.textContent = "";
      setTimeout(updateCounters, 0);
    });
  });

  /* ---------- Contador de caracteres del textarea ---------- */
  function updateCounters() {
    $$("[data-count-target]").forEach(function (area) {
      var out = document.getElementById(area.getAttribute("data-count-target"));
      if (out) out.textContent = area.value.length + " / " + area.maxLength;
    });
  }
  $$("[data-count-target]").forEach(function (area) { area.addEventListener("input", updateCounters); });
  updateCounters();
})();
