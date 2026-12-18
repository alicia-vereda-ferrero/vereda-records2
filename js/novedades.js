// ===== Novedades: filtros por género, orden y botón de guardar =====

// Enseña solo los discos del género elegido ("todos" enseña todos)
function filtrar(genero) {
  let tarjetas = document.querySelectorAll(".tarjeta-disco");
  let visibles = 0;

  for (let i = 0; i < tarjetas.length; i++) {
    if (genero === "todos" || tarjetas[i].getAttribute("data-filtro") === genero) {
      tarjetas[i].classList.remove("d-none");
      visibles = visibles + 1;
    } else {
      tarjetas[i].classList.add("d-none");
    }
  }
  document.getElementById("numeroResultados").textContent = visibles;

  // Se marca el botón del género elegido
  let botones = document.querySelectorAll(".filtro-genero");
  for (let i = 0; i < botones.length; i++) {
    if (botones[i].getAttribute("data-genero") === genero) {
      botones[i].classList.add("activo");
    } else {
      botones[i].classList.remove("activo");
    }
  }
}

// Pasa "29,90" a 29.9 para poder comparar precios
function leerPrecio(tarjeta) {
  return Number(tarjeta.getAttribute("data-precio").replace(",", "."));
}

// Ordena las tarjetas según lo elegido en el desplegable
function ordenar() {
  let criterio = document.getElementById("orden").value;
  let rejilla = document.getElementById("rejillaDiscos");
  let tarjetas = rejilla.querySelectorAll(".tarjeta-disco");

  // Se copian las tarjetas a un array normal para poder ordenarlo
  let lista = [];
  for (let i = 0; i < tarjetas.length; i++) {
    lista.push(tarjetas[i]);
  }

  lista.sort(function (a, b) {
    if (criterio === "precio-asc") {
      return leerPrecio(a) - leerPrecio(b);
    } else if (criterio === "precio-desc") {
      return leerPrecio(b) - leerPrecio(a);
    } else if (criterio === "titulo") {
      return a.getAttribute("data-titulo").localeCompare(b.getAttribute("data-titulo"));
    } else {
      return Number(a.getAttribute("data-orden")) - Number(b.getAttribute("data-orden"));
    }
  });

  // appendChild mueve cada tarjeta al final, así quedan en el orden nuevo
  for (let i = 0; i < lista.length; i++) {
    rejilla.appendChild(lista[i]);
  }
}

// Corazón: guarda o quita el disco y actualiza el contador
function pulsarGuardar() {
  let icono = this.querySelector("i");

  if (this.classList.contains("guardado")) {
    this.classList.remove("guardado");
    icono.classList.remove("bi-heart-fill");
    icono.classList.add("bi-heart");
  } else {
    this.classList.add("guardado");
    icono.classList.remove("bi-heart");
    icono.classList.add("bi-heart-fill");
  }

  let guardados = document.querySelectorAll(".boton-guardar.guardado");
  document.getElementById("numeroGuardados").textContent = guardados.length;
}

// Lee el género que viene en la dirección (novedades.html#rap)
function filtrarPorDireccion() {
  let genero = window.location.hash.substring(1);
  if (genero === "") {
    genero = "todos";
  }
  filtrar(genero);
}

function inicioNovedades() {
  let botones = document.querySelectorAll(".filtro-genero");
  for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function () {
      filtrar(this.getAttribute("data-genero"));
    });
  }

  let corazones = document.querySelectorAll(".boton-guardar");
  for (let i = 0; i < corazones.length; i++) {
    corazones[i].addEventListener("click", pulsarGuardar);
  }

  document.getElementById("orden").addEventListener("change", ordenar);

  filtrarPorDireccion();
}

// Si se elige otro género en el menú estando ya en Novedades
window.addEventListener("hashchange", filtrarPorDireccion);
document.addEventListener("DOMContentLoaded", inicioNovedades);
