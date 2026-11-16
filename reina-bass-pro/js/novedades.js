/* REINA BASS PRO — filtro de la página de novedades
   Los botones de opción (.btn-check) de Bootstrap marcan el tipo de producto y
   aquí se ocultan o muestran las tarjetas con la utilidad .d-none de Bootstrap. */
(function () {
  "use strict";

  var grid = document.getElementById("novedades-grid");
  var counter = document.getElementById("novedades-count");
  if (!grid || !counter) return;

  var items = Array.prototype.slice.call(grid.children);
  var filtros = document.querySelectorAll('input[name="novedades-filtro"]');

  function aplicar(tipo) {
    var visibles = 0;
    items.forEach(function (item) {
      var coincide = tipo === "todas" || item.getAttribute("data-type") === tipo;
      item.classList.toggle("d-none", !coincide);
      if (coincide) visibles++;
    });
    counter.textContent = visibles;
  }

  Array.prototype.forEach.call(filtros, function (filtro) {
    filtro.addEventListener("change", function () { aplicar(filtro.value); });
  });
})();
