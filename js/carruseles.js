// ===== Filas horizontales de discos con flechas =====
// Cada flecha tiene data-fila (el id de la fila que mueve)
// y data-direccion (1 para ir a la derecha y -1 para ir a la izquierda).
// El movimiento suave lo hace el CSS (scroll-behavior: smooth).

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
