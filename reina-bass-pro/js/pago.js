/* REINA BASS PRO — página de pago (pago.html)
   - Resumen del pedido a partir del carrito que guarda script.js (window.rbpCarrito).
   - Subtotal, código promocional, gastos de envío y total.
   - Validación de Bootstrap (.was-validated) con comprobaciones extra para la tarjeta.
   - Al pagar se abre el modal de Bootstrap con el número de pedido y se vacía el carrito.
   Es una tienda de demostración: los datos del formulario no se envían ni se guardan.
   Todo el contenido se escribe con textContent y createElement (nunca con innerHTML). */
(function () {
  "use strict";

  var carrito = window.rbpCarrito;
  var form = document.getElementById("form-pago");
  if (!carrito || !form || !window.bootstrap) return;

  var ENVIO_GRATIS_DESDE = 60;
  var PRECIO_ENVIO = { estandar: 4.95, urgente: 9.95 };
  var CODIGOS = { BIENVENIDO10: 10 }; // % de descuento (es el código que anuncia la portada)
  var MAX_UNIDADES = 99;

  var euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
  var descuentoPct = 0;

  /* ---------- Utilidades ---------- */
  function porId(id) { return document.getElementById(id); }
  function el(etiqueta, clase, texto) {
    var nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
  }
  function redondear(n) { return Math.round(n * 100) / 100; }
  function marcado(nombre) {
    var r = form.querySelector('input[name="' + nombre + '"]:checked');
    return r ? r.value : "";
  }

  /* ---------- Cálculo del pedido ---------- */
  function calcular(items) {
    var subtotal = 0;
    var unidades = 0;
    items.forEach(function (i) { subtotal += i.precio * i.cantidad; unidades += i.cantidad; });
    subtotal = redondear(subtotal);
    var descuento = redondear(subtotal * descuentoPct / 100);
    var base = redondear(subtotal - descuento);
    var metodo = marcado("envio") || "estandar";
    var envio = metodo === "estandar" && base >= ENVIO_GRATIS_DESDE ? 0 : PRECIO_ENVIO[metodo];
    return { unidades: unidades, subtotal: subtotal, descuento: descuento, base: base, envio: envio, total: redondear(base + envio) };
  }

  /* ---------- Una línea del resumen ---------- */
  function botonCantidad(texto, accion, indice, etiqueta) {
    var b = el("button", "btn btn-white", texto);
    b.type = "button";
    b.setAttribute("data-accion", accion);
    b.setAttribute("data-indice", String(indice));
    b.setAttribute("aria-label", etiqueta);
    return b;
  }

  function crearLinea(item, indice) {
    var li = el("li", "list-group-item d-flex gap-3 align-items-center");

    if (item.img) {
      var foto = el("img", "checkout-item__img");
      foto.src = item.img;
      foto.alt = "";
      li.appendChild(foto);
    }

    var info = el("div", "checkout-item__info flex-grow-1");
    info.appendChild(el("p", "fw-bold mb-1", item.nombre));
    info.appendChild(el("p", "small text-secondary mb-2", euros.format(item.precio) + " / unidad"));

    var controles = el("div", "d-flex align-items-center gap-3");
    var grupo = el("div", "input-group input-group-sm checkout-qty");
    grupo.setAttribute("role", "group");
    grupo.setAttribute("aria-label", "Cantidad de " + item.nombre);
    var menos = botonCantidad("−", "menos", indice, "Quitar una unidad de " + item.nombre);
    menos.disabled = item.cantidad <= 1;
    var mas = botonCantidad("+", "mas", indice, "Añadir una unidad de " + item.nombre);
    mas.disabled = item.cantidad >= MAX_UNIDADES;
    var valor = el("output", "form-control d-flex align-items-center justify-content-center", String(item.cantidad));
    grupo.appendChild(menos);
    grupo.appendChild(valor);
    grupo.appendChild(mas);
    controles.appendChild(grupo);

    var quitar = el("button", "checkout-item__remove", "Quitar");
    quitar.type = "button";
    quitar.setAttribute("data-accion", "quitar");
    quitar.setAttribute("data-indice", String(indice));
    quitar.setAttribute("aria-label", "Quitar " + item.nombre + " del carrito");
    controles.appendChild(quitar);
    info.appendChild(controles);

    li.appendChild(info);
    li.appendChild(el("span", "fw-bold text-nowrap", euros.format(redondear(item.precio * item.cantidad))));
    return li;
  }

  /* ---------- Pintar el resumen ---------- */
  var lista = porId("resumen-lista");

  function render() {
    var items = carrito.leer();
    var vacio = items.length === 0;
    porId("carrito-vacio").classList.toggle("d-none", !vacio);
    porId("checkout").classList.toggle("d-none", vacio);
    if (vacio) return;

    lista.textContent = "";
    items.forEach(function (item, i) { lista.appendChild(crearLinea(item, i)); });

    var t = calcular(items);
    porId("resumen-unidades").textContent = t.unidades;
    porId("resumen-subtotal").textContent = euros.format(t.subtotal);
    porId("resumen-descuento-fila").classList.toggle("d-none", t.descuento === 0);
    porId("resumen-descuento").textContent = "−" + euros.format(t.descuento);
    porId("resumen-envio").textContent = t.envio === 0 ? "Gratis" : euros.format(t.envio);
    porId("resumen-total").textContent = euros.format(t.total);
    porId("boton-total").textContent = euros.format(t.total);
    porId("precio-estandar").textContent = t.base >= ENVIO_GRATIS_DESDE ? "Gratis" : euros.format(PRECIO_ENVIO.estandar);

    // Barra de progreso hacia el envío estándar gratis
    var porcentaje = Math.min(100, Math.round(t.base / ENVIO_GRATIS_DESDE * 100));
    var falta = redondear(ENVIO_GRATIS_DESDE - t.base);
    porId("envio-gratis-barra").style.width = porcentaje + "%";
    porId("envio-gratis-progreso").setAttribute("aria-valuenow", String(porcentaje));
    porId("envio-gratis-texto").textContent = falta > 0
      ? "Te faltan " + euros.format(falta) + " para el envío estándar gratis."
      : "¡Tienes el envío estándar gratis!";
  }

  // + / − / Quitar (delegación: las líneas se vuelven a crear en cada render)
  lista.addEventListener("click", function (e) {
    var objetivo = e.target.closest("button[data-accion]");
    if (!objetivo) return;
    var items = carrito.leer();
    var i = parseInt(objetivo.getAttribute("data-indice"), 10);
    if (!items[i]) return;
    var accion = objetivo.getAttribute("data-accion");
    var selector = null;

    if (accion === "quitar") {
      items.splice(i, 1);
      if (items.length) selector = '[data-accion="quitar"][data-indice="' + Math.min(i, items.length - 1) + '"]';
    } else {
      var cambio = accion === "mas" ? 1 : -1;
      items[i].cantidad = Math.max(1, Math.min(MAX_UNIDADES, items[i].cantidad + cambio));
      selector = '[data-accion="' + accion + '"][data-indice="' + i + '"]';
    }
    carrito.guardar(items);
    render();

    // Se devuelve el foco al botón equivalente para no perder la posición con el teclado
    var destino = selector && lista.querySelector(selector);
    if (destino && destino.disabled) destino = lista.querySelector('[data-accion="mas"][data-indice="' + i + '"]');
    if (destino) destino.focus();
  });

  /* ---------- Código promocional ---------- */
  var codigo = porId("codigo");
  function aplicarCodigo() {
    var valor = codigo.value.trim().toUpperCase();
    codigo.classList.remove("is-valid", "is-invalid");
    if (valor === "") {
      descuentoPct = 0;
    } else if (Object.prototype.hasOwnProperty.call(CODIGOS, valor)) {
      descuentoPct = CODIGOS[valor];
      codigo.classList.add("is-valid");
      porId("codigo-ok").textContent = "Código " + valor + " aplicado: −" + descuentoPct + " % en los productos.";
    } else {
      descuentoPct = 0;
      codigo.classList.add("is-invalid");
    }
    render();
  }
  porId("codigo-aplicar").addEventListener("click", aplicarCodigo);
  codigo.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); aplicarCodigo(); }
  });

  /* ---------- Método de envío ---------- */
  Array.prototype.forEach.call(form.querySelectorAll('input[name="envio"]'), function (radio) {
    radio.addEventListener("change", render);
  });

  /* ---------- Método de pago: solo se valida el bloque elegido ---------- */
  // Un <fieldset disabled> no se valida ni se envía, así que basta con desactivar los otros
  var paneles = { tarjeta: porId("datos-tarjeta"), bizum: porId("datos-bizum"), transferencia: porId("datos-transferencia") };
  function mostrarPago() {
    var metodo = marcado("pago") || "tarjeta";
    Object.keys(paneles).forEach(function (clave) {
      var activo = clave === metodo;
      paneles[clave].classList.toggle("d-none", !activo);
      paneles[clave].disabled = !activo;
    });
  }
  Array.prototype.forEach.call(form.querySelectorAll('input[name="pago"]'), function (radio) {
    radio.addEventListener("change", mostrarPago);
  });

  /* ---------- Tarjeta: formato y comprobaciones extra ---------- */
  var numero = porId("tarjeta-numero");
  var caducidad = porId("tarjeta-caducidad");

  // Algoritmo de Luhn: detecta números de tarjeta mal escritos
  function luhn(digitos) {
    var suma = 0;
    for (var i = 0; i < digitos.length; i++) {
      var d = parseInt(digitos.charAt(digitos.length - 1 - i), 10);
      if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
      suma += d;
    }
    return suma % 10 === 0;
  }
  function validarNumero() {
    var digitos = numero.value.replace(/\D/g, "");
    numero.setCustomValidity(digitos.length === 16 && luhn(digitos) ? "" : "Número de tarjeta no válido");
  }
  // MM/AA, que no esté caducada y sin fechas absurdas (más de 15 años vista)
  function validarCaducidad() {
    var m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(caducidad.value);
    var valida = false;
    if (m) {
      var mes = parseInt(m[1], 10);
      var anio = 2000 + parseInt(m[2], 10);
      var hoy = new Date();
      valida = new Date(anio, mes, 1) > hoy && anio <= hoy.getFullYear() + 15;
    }
    caducidad.setCustomValidity(valida ? "" : "Fecha de caducidad no válida");
  }

  numero.addEventListener("input", function () {
    var digitos = numero.value.replace(/\D/g, "").slice(0, 16);
    numero.value = digitos.replace(/(\d{4})(?=\d)/g, "$1 ");
    validarNumero();
  });
  caducidad.addEventListener("input", function () {
    var digitos = caducidad.value.replace(/\D/g, "").slice(0, 4);
    caducidad.value = digitos.length > 2 ? digitos.slice(0, 2) + "/" + digitos.slice(2) : digitos;
    validarCaducidad();
  });

  /* ---------- Pagar ---------- */
  var modalEl = porId("modal-compra");
  var modal = new bootstrap.Modal(modalEl);

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // tienda de demostración: no se envía nada a ningún servidor
    if (!paneles.tarjeta.disabled) { validarNumero(); validarCaducidad(); }

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      var primero = form.querySelector(":invalid");
      if (primero) primero.focus();
      return;
    }

    var items = carrito.leer();
    if (!items.length) { render(); return; }
    var t = calcular(items);

    porId("compra-numero").textContent = "RBP-" + String(Date.now()).slice(-6);
    porId("compra-total").textContent = euros.format(t.total);
    porId("compra-email").textContent = form.elements.email.value;
    porId("compra-entrega").textContent = marcado("envio") === "urgente" ? "24 horas" : "24/48 horas";

    // Se borran del formulario los datos de pago y se vacía el carrito
    form.reset();
    form.classList.remove("was-validated");
    numero.setCustomValidity("");
    caducidad.setCustomValidity("");
    codigo.value = "";
    codigo.classList.remove("is-valid", "is-invalid");
    descuentoPct = 0;
    mostrarPago();
    carrito.vaciar();

    modal.show();
  });

  // Al cerrar el aviso, la página pasa a mostrar el carrito vacío
  modalEl.addEventListener("hidden.bs.modal", render);

  mostrarPago();
  render();
})();
