(function () {
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
      });
    });
  }

  /*
   * Carga automática de imágenes cuando existan en la ruta indicada.
   * Coloca tus archivos en images/landing/ y se mostrarán solos.
   */
  document.querySelectorAll(".img-placeholder[data-image]").forEach(function (el) {
    var src = el.getAttribute("data-image");
    var img = new Image();

    img.onload = function () {
      img.alt = el.querySelector(".placeholder-label span")
        ? el.querySelector(".placeholder-label span").textContent
        : "Museo360";
      el.appendChild(img);
      el.classList.add("has-image");
    };

    img.src = src;
  });
})();
