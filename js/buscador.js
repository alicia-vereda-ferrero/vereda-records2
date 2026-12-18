// ===== Buscador de vinilos con Alpine.js =====
// Usa la API pública de MusicBrainz con fetch() y busca SOLO ediciones en vinilo.
// Tiene tres estados: cargando, resultado y error.
// MusicBrainz a veces contesta "ocupado" (error 503). Por eso, si pasa,
// se espera un poco con setTimeout y se vuelve a pedir (hasta 6 intentos).
// Portadas: primero se prueba la de esa edición; si no hay, la del disco
// (cualquier otra edición); y si tampoco, se dibuja una con el título.

function buscadorVinilos() {
  return {
    texto: "",
    buscado: false,
    cargando: false,
    error: "",
    vinilos: [],
    total: 0,
    pagina: 0,
    porPagina: 24,
    intentos: 0,

    // Si se llega con catalogo.html?q=... se busca directamente
    init() {
      let parametros = new URLSearchParams(window.location.search);
      let q = parametros.get("q");
      if (q) {
        this.texto = q;
        this.buscar();
      }
    },

    buscar() {
      this.pagina = 0;
      this.vinilos = [];
      this.pedir();
    },

    cargarMas() {
      this.pagina = this.pagina + 1;
      this.pedir();
    },

    pedir() {
      // Se quitan las comillas para no romper la búsqueda
      let limpio = this.texto.trim().replaceAll('"', "");

      if (limpio === "") {
        this.buscado = true;
        this.error = "Escribe un artista o un disco para buscar.";
        return;
      }

      this.buscado = true;
      this.cargando = true;
      this.error = "";

      // Se busca por título o por artista, y solo en formatos de vinilo
      let consulta = '(release:"' + limpio + '" OR artist:"' + limpio + '") AND ' +
                     '(format:"Vinyl" OR format:"12\\" Vinyl" OR format:"7\\" Vinyl" OR format:"10\\" Vinyl")';

      let url = "https://musicbrainz.org/ws/2/release/?fmt=json" +
                "&limit=" + this.porPagina +
                "&offset=" + (this.pagina * this.porPagina) +
                "&query=" + encodeURIComponent(consulta);

      fetch(url)
        .then((respuesta) => {
          // Servidor ocupado: se esperan 2 segundos y se vuelve a intentar
          if (respuesta.status === 503 && this.intentos < 6) {
            this.intentos = this.intentos + 1;
            setTimeout(() => {
              this.pedir();
            }, 2000);
            return null;
          }
          if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
          }
          return respuesta.json();
        })
        .then((datos) => {
          if (datos === null) {
            return; // se está reintentando, el spinner sigue
          }
          this.intentos = 0;
          this.total = datos.count;
          for (let i = 0; i < datos.releases.length; i++) {
            this.vinilos.push(this.preparar(datos.releases[i]));
          }
          if (this.vinilos.length === 0) {
            this.error = "No hay ningún vinilo de «" + limpio + "» en el catálogo. Prueba con otro nombre.";
          }
          this.cargando = false;
        })
        .catch(() => {
          this.intentos = 0;
          this.error = "No se ha podido conectar con el catálogo. Espera unos segundos y vuelve a intentarlo.";
          this.cargando = false;
        });
    },

    // Se llama cuando una portada no carga
    otraPortada(vinilo) {
      if (vinilo.portadaDisco !== "" && vinilo.portada !== vinilo.portadaDisco) {
        vinilo.portada = vinilo.portadaDisco;
      } else {
        vinilo.sinPortada = true;
      }
    },

    // Se sacan los datos que se enseñan en cada tarjeta
    preparar(disco) {
      let artista = "Artista desconocido";
      if (disco["artist-credit"] && disco["artist-credit"].length > 0) {
        artista = disco["artist-credit"][0].name;
      }

      let sello = "Sello desconocido";
      if (disco["label-info"] && disco["label-info"].length > 0 && disco["label-info"][0].label) {
        sello = disco["label-info"][0].label.name;
      }

      let formato = "Vinilo";
      if (disco.media && disco.media.length > 0 && disco.media[0].format) {
        formato = disco.media[0].format;
        if (disco.media.length > 1) {
          formato = disco.media.length + " × " + formato;
        }
      }

      let anio = "s. f.";
      if (disco.date) {
        anio = disco.date.substring(0, 4);
      }

      let pais = "—";
      if (disco.country) {
        pais = disco.country;
      }

      // Portada del disco en general (sirve la de cualquier edición)
      let portadaDisco = "";
      if (disco["release-group"]) {
        portadaDisco = "https://coverartarchive.org/release-group/" + disco["release-group"].id + "/front-250";
      }

      return {
        id: disco.id,
        titulo: disco.title,
        artista: artista,
        sello: sello,
        formato: formato,
        anio: anio,
        pais: pais,
        portada: "https://coverartarchive.org/release/" + disco.id + "/front-250",
        portadaDisco: portadaDisco,
        sinPortada: false,
        enlace: "https://musicbrainz.org/release/" + disco.id
      };
    }
  };
}
