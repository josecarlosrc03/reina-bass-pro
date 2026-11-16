/* REINA BASS PRO — ficha de una novedad (novedad.html)
   La página es una sola: según el producto pedido en la dirección (novedad.html?id=daiwa-fuego)
   se rellenan el carrusel, el título, el precio, las pestañas y los productos relacionados.
   Todo se escribe con textContent y createElement (nunca con innerHTML). */
(function () {
  "use strict";

  /* ---------- Catálogo de novedades (los mismos productos que novedades.html) ---------- */
  var PRODUCTOS = {
    "abu-elite-80h": {
      nombre: "Caña Abu García Elite 80 H",
      marca: "Abu Garcia",
      tipo: "Cañas de spinning",
      precio: 159,
      antes: null,
      valoracion: 5,
      opiniones: 14,
      stock: "En stock · Envío en 24/48 h",
      stockBajo: false,
      resumen: "La versión más potente de la gama Abu García: carbono de alto módulo para lanzar señuelos pesados.",
      descripcion: [
        "Caña de spinning Abu García Elite 80 H, fabricada en carbono de alto módulo. Pensada para pescar lucio y black bass con señuelos pesados y swimbaits.",
        "Acción rápida y potencia heavy para clavar con seguridad y controlar a los peces grandes. Incluye funda de transporte."
      ],
      specs: [
        ["Marca", "Abu Garcia"], ["Modelo", "Elite 80 H"], ["Longitud", "2,44 m"], ["Potencia", "Pesada (H)"],
        ["Acción", "Rápida"], ["Peso", "142 g"], ["Material", "Carbono de alto módulo"],
        ["Uso recomendado", "Lucio y black bass con señuelos pesados"], ["Incluye", "Funda de transporte"]
      ],
      imagenes: [
        { src: "img/cana-abu-detalle.png", alt: "Caña de spinning Abu García Elite 80 H, vista de detalle" },
        { src: "img/cana.png", alt: "Caña de spinning Abu García Elite 80 H, vista completa" },
        { src: "img/depredadores.png", alt: "Black bass y lucio, las especies para las que está pensada" }
      ]
    },
    "daiwa-fuego": {
      nombre: "Caña Daiwa Fuego 2,40 m",
      marca: "Daiwa",
      tipo: "Cañas de spinning",
      precio: 149,
      antes: null,
      valoracion: 5,
      opiniones: 12,
      stock: "En stock · Envío en 24/48 h",
      stockBajo: false,
      resumen: "Una caña ligera y sensible de 2,40 m para pescar depredadores a spinning durante todo el día.",
      descripcion: [
        "Caña de spinning Daiwa Fuego de 2,40 m, ligera y muy sensible. Transmite hasta las picadas más suaves y permite lanzar con precisión.",
        "Un blank de carbono equilibrado que responde bien tanto con señuelos blandos como con vinilos y pequeños crankbaits."
      ],
      specs: [
        ["Marca", "Daiwa"], ["Modelo", "Fuego"], ["Longitud", "2,40 m"], ["Potencia", "Media-Pesada (MH)"],
        ["Acción", "Rápida"], ["Peso", "135 g"], ["Material", "Carbono"], ["Uso recomendado", "Spinning de depredadores"]
      ],
      imagenes: [
        { src: "img/cana.png", alt: "Caña de spinning Daiwa Fuego" },
        { src: "img/depredadores.png", alt: "Black bass y lucio bajo el agua entre la vegetación" }
      ]
    },
    "major-pro-3000": {
      nombre: "Carrete Major Pro 3000",
      marca: "Major",
      tipo: "Carretes de spinning",
      precio: 139,
      antes: null,
      valoracion: 4,
      opiniones: 8,
      stock: "Últimas unidades · Envío en 24/48 h",
      stockBajo: true,
      resumen: "Recuperación suave y freno progresivo para las jornadas largas de spinning.",
      descripcion: [
        "Carrete de spinning Major Pro 3000, con recuperación suave y un freno delantero progresivo que protege el hilo en las carreras.",
        "Tamaño 3000, ideal para combinar con cañas de acción rápida y pescar black bass o lucio pequeño."
      ],
      specs: [
        ["Marca", "Major"], ["Modelo", "Pro 3000"], ["Tamaño", "3000"], ["Rodamientos", "7 + 1"],
        ["Relación de recuperación", "5,2:1"], ["Peso", "255 g"], ["Freno", "Delantero progresivo"],
        ["Capacidad", "0,28 mm / 200 m"]
      ],
      imagenes: [
        { src: "img/carrete.png", alt: "Carrete de spinning Major Pro 3000" },
        { src: "img/depredadores.png", alt: "Black bass y lucio bajo el agua entre la vegetación" }
      ]
    },
    "sikkario-15": {
      nombre: "Swimbait Sikkario articulado 15 cm",
      marca: "Sikkario",
      tipo: "Señuelos",
      precio: 29.9,
      antes: null,
      valoracion: 5,
      opiniones: 21,
      stock: "En stock · Envío en 24/48 h",
      stockBajo: false,
      resumen: "Swimbait articulado de acabado realista para provocar la picada de los depredadores más grandes.",
      descripcion: [
        "Swimbait Sikkario articulado de 15 cm, con un nado ondulante muy natural y un acabado realista que imita a una presa herida.",
        "Hundimiento lento para trabajarlo en distintas profundidades, con anzuelos triples de gran resistencia."
      ],
      specs: [
        ["Marca", "Sikkario"], ["Modelo", "Articulado"], ["Longitud", "15 cm"], ["Peso", "38 g"],
        ["Hundimiento", "Lento"], ["Acabado", "Realista"], ["Anzuelos", "Triples"],
        ["Uso recomendado", "Lucio y black bass grande"]
      ],
      imagenes: [
        { src: "img/swimbait.png", alt: "Señuelo swimbait articulado Sikkario" },
        { src: "img/depredadores.png", alt: "Black bass y lucio bajo el agua entre la vegetación" }
      ]
    },
    "zoom-pro-pack6": {
      nombre: "Cangrejo Zoom Pro, pack de 6",
      marca: "Zoom",
      tipo: "Señuelos",
      precio: 12.75,
      antes: 15,
      valoracion: 5,
      opiniones: 34,
      stock: "En stock · Envío en 24/48 h",
      stockBajo: false,
      resumen: "El señuelo imitador de cangrejo de río en pack de seis unidades, una trampa muy realista para el black bass.",
      descripcion: [
        "Pack de 6 señuelos Zoom Pro con forma de cangrejo de río. Un vinilo blando de gran flotabilidad en las pinzas que se mueven con la recogida.",
        "Se monta al texas o al carolina, y es muy eficaz entre vegetación y rocas, donde se esconde el black bass."
      ],
      specs: [
        ["Marca", "Zoom"], ["Modelo", "Cangrejo Pro"], ["Unidades", "6"], ["Longitud", "9 cm"],
        ["Material", "Plástico blando"], ["Color", "Verde calabaza"], ["Uso recomendado", "Black bass"]
      ],
      imagenes: [
        { src: "img/cangrejo.png", alt: "Señuelo cangrejo Zoom Pro" },
        { src: "img/depredadores.png", alt: "Black bass y lucio bajo el agua entre la vegetación" }
      ]
    },
    "pack-iniciacion": {
      nombre: "Pack iniciación Black Bass",
      marca: "Reina Bass Pro",
      tipo: "Packs",
      precio: 199,
      antes: null,
      valoracion: 4,
      opiniones: 5,
      stock: "En stock · Envío en 24/48 h",
      stockBajo: false,
      resumen: "Todo lo necesario para empezar con el black bass: caña, carrete y tres señuelos.",
      descripcion: [
        "Un equipo completo para dar tus primeros pasos con el black bass, con material elegido por nuestros pescadores para que todo funcione bien en conjunto.",
        "Incluye una caña de spinning, un carrete ya equilibrado con ella y tres señuelos para empezar a pescar desde el primer día."
      ],
      specs: [
        ["Marca", "Reina Bass Pro"], ["Incluye", "Caña de spinning, carrete y 3 señuelos"], ["Nivel", "Iniciación"],
        ["Uso recomendado", "Black bass en embalse y río"], ["Garantía", "2 años"]
      ],
      imagenes: [
        { src: "img/depredadores.png", alt: "Black bass y lucio bajo el agua entre la vegetación" },
        { src: "img/carrete.png", alt: "Carrete de spinning incluido en el pack" },
        { src: "img/cana.png", alt: "Caña de spinning incluida en el pack" },
        { src: "img/swimbait.png", alt: "Señuelo swimbait incluido en el pack" }
      ]
    }
  };
  var ORDEN = ["abu-elite-80h", "daiwa-fuego", "major-pro-3000", "sikkario-15", "zoom-pro-pack6", "pack-iniciacion"];

  /* ---------- Utilidades ---------- */
  function porId(id) { return document.getElementById(id); }

  // Crea un elemento con clase y texto opcionales (el texto va siempre como texto, no como HTML)
  function el(etiqueta, clase, texto) {
    var nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
  }

  function formatearPrecio(n) {
    return (n % 1 === 0 ? String(n) : n.toFixed(2).replace(".", ",")) + "€";
  }

  function descuento(p) { return Math.round((1 - p.precio / p.antes) * 100); }

  // Rellena un <p class="price"> con el precio (y el precio anterior y el descuento si lo hay)
  function rellenarPrecio(contenedor, p, conIva) {
    contenedor.textContent = "";
    if (p.antes) {
      contenedor.appendChild(el("s", "price__old", formatearPrecio(p.antes)));
      contenedor.appendChild(el("span", "price__now", formatearPrecio(p.precio)));
      if (conIva) contenedor.appendChild(el("span", "badge bg-danger", "-" + descuento(p) + "%"));
    } else {
      contenedor.appendChild(document.createTextNode(formatearPrecio(p.precio)));
    }
    if (conIva) contenedor.appendChild(el("small", "price__tax", "IVA incluido"));
  }

  /* ---------- Tarjeta de un producto relacionado ---------- */
  function crearTarjeta(id, p) {
    var url = "novedad.html?id=" + id;
    var col = el("div", "col");
    var tarjeta = el("article", "card card--product h-100");

    tarjeta.appendChild(p.antes ? el("span", "badge bg-danger", "-" + descuento(p) + "%") : el("span", "badge bg-success", "NOVEDAD"));

    var media = el("a", "card__media");
    media.href = url;
    var foto = el("img", "card__img");
    foto.src = p.imagenes[0].src;
    foto.alt = p.imagenes[0].alt;
    foto.loading = "lazy";
    media.appendChild(foto);
    tarjeta.appendChild(media);

    var cuerpo = el("div", "card-body");
    cuerpo.appendChild(el("p", "card__brand", p.marca));
    var titulo = el("h3", "card-title card__title");
    var enlace = el("a", "", p.nombre);
    enlace.href = url;
    titulo.appendChild(enlace);
    cuerpo.appendChild(titulo);
    var precio = el("p", "price");
    rellenarPrecio(precio, p, false);
    cuerpo.appendChild(precio);
    tarjeta.appendChild(cuerpo);

    var boton = el("button", "btn btn-dark btn-sm card__btn", "COMPRAR");
    boton.type = "button";
    boton.setAttribute("data-add", "");
    boton.setAttribute("data-name", p.nombre);
    tarjeta.appendChild(boton);

    col.appendChild(tarjeta);
    return col;
  }

  /* ---------- Página ---------- */
  var ficha = porId("novedad");
  if (!ficha) return;

  var params = new URLSearchParams(window.location.search);
  var id = params.get("id") || ORDEN[0];
  var p = Object.prototype.hasOwnProperty.call(PRODUCTOS, id) ? PRODUCTOS[id] : null;

  // Producto desconocido: se avisa y se ocultan las zonas de la ficha
  if (!p) {
    porId("novedad-error").classList.remove("d-none");
    ficha.classList.add("d-none");
    porId("novedad-tabs-zona").classList.add("d-none");
    porId("novedad-relacionados").classList.add("d-none");
    return;
  }

  document.title = p.nombre + " | Reina Bass Pro";
  porId("novedad-migas").textContent = p.nombre;
  porId("novedad-marca").textContent = p.marca + " · " + p.tipo;
  porId("novedad-titulo").textContent = p.nombre;

  // Valoración: las estrellas por encima de la nota se apagan
  var estrellas = porId("novedad-estrellas");
  estrellas.setAttribute("aria-label", p.valoracion + " de 5 estrellas");
  Array.prototype.forEach.call(estrellas.querySelectorAll(".rating__star"), function (estrella, i) {
    estrella.classList.toggle("rating__star--off", i >= p.valoracion);
  });
  porId("novedad-nota").textContent = p.valoracion.toFixed(1).replace(".", ",") + " · " + p.opiniones + " valoraciones";

  rellenarPrecio(porId("novedad-precio"), p, true);

  var stock = porId("novedad-stock");
  stock.textContent = p.stock;
  stock.className = "stock" + (p.stockBajo ? " stock--low" : "");

  porId("novedad-resumen").textContent = p.resumen;
  porId("novedad-comprar").setAttribute("data-name", p.nombre);

  // Carrusel de Bootstrap: un indicador y una diapositiva por foto
  var indicadores = porId("galeria-indicadores");
  var diapositivas = porId("galeria-items");
  p.imagenes.forEach(function (imagen, i) {
    var indicador = el("button");
    indicador.type = "button";
    indicador.setAttribute("data-bs-target", "#galeria");
    indicador.setAttribute("data-bs-slide-to", String(i));
    indicador.setAttribute("aria-label", "Foto " + (i + 1));
    if (i === 0) {
      indicador.className = "active";
      indicador.setAttribute("aria-current", "true");
    }
    indicadores.appendChild(indicador);

    var diapositiva = el("div", "carousel-item" + (i === 0 ? " active" : ""));
    var foto = el("img", "d-block galeria__img");
    foto.src = imagen.src;
    foto.alt = imagen.alt;
    diapositiva.appendChild(foto);
    diapositivas.appendChild(diapositiva);
  });
  if (p.imagenes.length < 2) {
    Array.prototype.forEach.call(porId("galeria").querySelectorAll(".carousel-control-prev, .carousel-control-next, .carousel-indicators"), function (n) {
      n.classList.add("d-none");
    });
  }

  // Pestañas: descripción y especificaciones
  p.descripcion.forEach(function (parrafo, i) {
    porId("panel-descripcion").appendChild(el("p", i === p.descripcion.length - 1 ? "mb-0" : "", parrafo));
  });
  p.specs.forEach(function (fila) {
    var tr = el("tr");
    var th = el("th", "text-start w-50", fila[0]);
    th.setAttribute("scope", "row");
    tr.appendChild(th);
    tr.appendChild(el("td", "", fila[1]));
    porId("novedad-specs").appendChild(tr);
  });

  // Otras novedades: las tres primeras que no son la actual
  var relacionados = porId("novedad-relacionados-lista");
  ORDEN.filter(function (otro) { return otro !== id; }).slice(0, 3).forEach(function (otro) {
    relacionados.appendChild(crearTarjeta(otro, PRODUCTOS[otro]));
  });
})();
