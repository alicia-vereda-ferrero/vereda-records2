function moverFila() {
  let fila = document.getElementById(this.getAttribute("data-fila"));
  let direccion = Number(this.getAttribute("data-direccion"));
  let distancia = fila.clientWidth * 0.8;

  fila.scrollLeft = fila.scrollLeft + distancia * direccion;
}

document.addEventListener("DOMContentLoaded", function () {
  let flechas = document.querySelectorAll(".flecha-fila");
  for (let i = 0; i < flechas.length; i++) {
    flechas[i].addEventListener("click", moverFila);
  }
});
