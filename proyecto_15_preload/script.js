(function () {
  // Función auto-ejecutable que muestra la animación de carga
  function mostrarAnimacionCarga() {
    // Seleccionar elementos del preloader y de la página principal
    var preloader = document.querySelector(".preloader-container");
    var content = document.querySelector(".content");

    // Ocultar la página principal
    content.style.display = "none";

    // Mostrar la animación de carga durante 3 segundos (puedes ajustar el tiempo según lo necesites)
    setTimeout(function () {
      preloader.style.display = "none"; // Ocultar el preloader
      content.style.display = "block"; // Mostrar la página principal
    }, 1000);
  }

  // Llamar a la función de mostrar la animación de carga
  mostrarAnimacionCarga();
})();
