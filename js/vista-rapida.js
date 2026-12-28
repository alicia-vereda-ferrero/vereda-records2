// Al pulsar "Vista rápida" se rellena el modal con los datos

function abrirVistaRapida() {
  //el botón está dentro de .producto-imagen, que está dentro de .producto
  let tarjeta = this.parentElement.parentElement;
  let imagen = tarjeta.querySelector("img");
  let artista = tarjeta.getAttribute("data-artista");

  document.getElementById("vrPortada").src = imagen.src;
  document.getElementById("vrPortada").alt = imagen.alt;
  document.getElementById("vrArtista").textContent = artista;
  document.getElementById("vrTitulo").textContent = tarjeta.getAttribute("data-titulo");
  document.getElementById("vrPrecio").textContent = tarjeta.getAttribute("data-precio") + " €";
  document.getElementById("vrEstado").textContent = tarjeta.getAttribute("data-estado");
  document.getElementById("vrGenero").textContent = tarjeta.getAttribute("data-genero");
  document.getElementById("vrDescripcion").textContent = tarjeta.getAttribute("data-descripcion");
  document.getElementById("vrBuscar").href = "catalogo.html?q=" + encodeURIComponent(artista);
}

document.addEventListener("DOMContentLoaded", function () {
  let botones = document.querySelectorAll(".boton-vista-rapida");
  for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", abrirVistaRapida);
  }
});
