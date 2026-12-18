// ===== Cabecera fija que se hace más pequeña al bajar =====
// Se usan dos alturas distintas (150 para encoger y 50 para volver a crecer).
// Si se usara la misma, al encoger la cabecera la página sube un poco,
// se vuelve a cumplir la condición contraria y la cabecera "tiembla".

function comprobarCabecera() {
  let cabecera = document.getElementById("cabecera");

  if (window.scrollY > 150) {
    cabecera.classList.add("compacta");
  }

  if (window.scrollY < 50) {
    cabecera.classList.remove("compacta");
  }
}

document.addEventListener("scroll", comprobarCabecera);
document.addEventListener("DOMContentLoaded", comprobarCabecera);
