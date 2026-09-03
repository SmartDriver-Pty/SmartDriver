// =====================================================
// SMARTDRIVER - TRADUCCIÓN DE TALLERES
// =====================================================

const btnES = document.getElementById("idiomaBtnEs");
const btnEN = document.getElementById("idiomaBtnEN");


// =====================================================
// TRADUCCIONES
// =====================================================

const traducciones = {

    // =================================================
    // ESPAÑOL
    // =================================================

    es: {

        // HEADER
        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",

        // BANNER
        tituloTalleres:
            "TALLERES EN PANAMÁ",

        descripcion:
            "Encuentra talleres confiables cerca de ti.",

        // BUSCADOR
        busqueda:
            "Buscar por nombre o por dirección",

        miUbicacion:
            "Talleres más cercano",

        // SERVICIOS (FILTROS)
        tituloServicios:
            "Servicios",

        mecanicageneral:
            "Mecánica General",

        electromecanica:
            "Electromecanica",

        enderezadoypintura:
            "Enderezado y pintura",

        transmision:
            "Transmisión",

        // HORARIO
        tituloHorario:
            "Horario de Atención",

        abiertoahora:
            "Abierto ahora",

        veinticuatrohoras:
            "24 Horas",

        // CALIFICACIÓN
        tituloCalificacion:
            "Calificación Mínima",

        limpiarFiltros:
            "Limpiar Filtros",

        tallertitulo: "Taller Robinson",
        taller: "Taller de revisión de automóviles",
        direccion: "E Nte. 288-8, David, Provincia de Chiriquí",
        horario: "Abierto 24 horas",
        
        tallertitulo2: "Alineamiento Automotriz",
        taller2: "Taller de alineamiento y balanceo",
        direccion2: "E Nte. 288-8, David, Provincia de Chiriquí",
        horario2: "Abierto • Cierra a las 5PM",

        tallertitulo3: "Auto Paint David",
        taller3: "Enderezado y pintura",
        direccion3: "E Nte. 288-8, David, Provincia de Chiriquí",
        horario3: "Abierto • Cierra a las 5PM",

        tallertitulo4: "Transmisiones Chiriquí",
        taller4: "Transmisión",
        direccion4: "E Nte. 288-8, David, Provincia de Chiriquí",
        horario4: "Abierto • Cierra a las 5PM",

        tallertitulo5: "Electromecánica Díaz",
        taller5: "Electromecánica",
        direccion5: "E Nte. 288-8, David, Provincia de Chiriquí",
        horario5: "Abierto • Cierra a las 5PM",

        tallertitulo6: "autoservicios Marconela",
        taller6: "Autoservicios Marconela",
        direccion6: "E Nte. 288-8, David, Provincia de Chiriquí",
        horario6: "Abierto • Cierra a las 5PM",

        tallertitulo7: "Excel automotriz",  
        taller7: "Servicio automotriz general", 
        direccion7: "E Nte. 288-8, David, Provincia de Chiriquí",
        horario7: "Abierto • Cierra a las 5PM",



        // CONTACTO
        contactoTag:
            "CONTACTO",

        contactoTitle:
            "Estamos para ayudarte",

        contactoDescription:
            "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

        direccionTitle:
            "Dirección",

        direccionDescription:
            "Centro Supérate David FEGRJ",

        telefonoTitle:
            "Teléfono",

        correoTitle:
            "Correo",

        // FOOTER
        footerDescription:
            "Conduce informado, llega seguro",

        horarioTitle:
            "Lunes a Viernes",

        copy:
            "Copyright@SmartDriver"
    },


    // =================================================
    // ENGLISH
    // =================================================

    en: {

        // HEADER
        navInicio:
            "HOME",

        navCatalogo:
            "CATALOG",

        navRecursos:
            "RESOURCES",

        navContacto:
            "CONTACT",

        // BANNER
        tituloTalleres:
            "AUTO SHOPS IN PANAMA",

        descripcion:
            "Find reliable auto shops near you.",

        // SEARCH
        busqueda:
            "Search by name or address",

        miUbicacion:
            "Nearest shop",

        // SERVICES (FILTERS)
        tituloServicios:
            "Services",

        mecanicageneral:
            "General Mechanics",

        electromecanica:
            "Electromechanics",

        enderezadoypintura:
            "Body Work and Painting",

        transmision:
            "Transmission",

        // HOURS
        tituloHorario:
            "Business Hours",

        abiertoahora:
            "Open now",

        veinticuatrohoras:
            "24 Hours",

        // RATING
        tituloCalificacion:
            "Minimum Rating",

        limpiarFiltros:
            "Clear Filters",

        // CONTACT
        contactoTag:
            "CONTACT",

        contactoTitle:
            "We're here to help",

        contactoDescription:
            "Do you have questions or want more information about our vehicles and services?",

        direccionTitle:
            "Address",

        direccionDescription:
            "Centro Supérate David FEGRJ",

        telefonoTitle:
            "Phone",

        correoTitle:
            "Email",

        // FOOTER
        footerDescription:
            "Drive informed, arrive safely",

        horarioTitle:
            "Monday to Friday",

        copy:
            "Copyright@SmartDriver"
    }

};


// =====================================================
// IDs QUE SON ETIQUETAS CON CHECKBOX (label > input + texto)
// A estos NO se les puede aplicar textContent directo,
// porque borraría el checkbox. Se traduce solo el
// nodo de texto y se conserva el input.
// =====================================================

const idsConCheckbox = [
    "mecanicageneral",
    "electromecanica",
    "enderezadoypintura",
    "transmision",
    "abiertoahora",
    "veinticuatrohoras"
];


// -----------------------------------------------------
// Reemplaza solo el texto visible de un label,
// dejando intacto el <input> que contiene.
// -----------------------------------------------------

function traducirLabelConCheckbox(id, texto) {

    const label =
        document.getElementById(id);

    if (!label) return;

    const span =
        label.querySelector("span");

    if (span) {
        span.textContent = texto;
    }
}


// =====================================================
// APLICAR IDIOMA
// =====================================================

function aplicarIdioma(idioma) {

    const textos = traducciones[idioma];

    if (!textos) return;


    // -----------------------------------------------
    // GUARDAR IDIOMA
    // -----------------------------------------------

    localStorage.setItem(
        "idiomaSmartDriver",
        idioma
    );


    // -----------------------------------------------
    // CAMBIAR LANG DEL HTML
    // -----------------------------------------------

    document.documentElement.lang = idioma;


    // -----------------------------------------------
    // TRADUCIR TODOS LOS IDs
    // -----------------------------------------------

    Object.keys(textos).forEach(id => {

        // Placeholder del buscador (no es texto visible)
        if (id === "busqueda") return;

        // Labels que contienen un checkbox
        if (idsConCheckbox.includes(id)) {
            traducirLabelConCheckbox(id, textos[id]);
            return;
        }

        const elemento =
            document.getElementById(id);

        if (!elemento) return;

        elemento.textContent = textos[id];

    });


    // -----------------------------------------------
    // PLACEHOLDER DEL BUSCADOR
    // -----------------------------------------------

    const buscador =
        document.getElementById("busqueda");

    if (buscador) {

        buscador.placeholder =
            textos.busqueda;

    }

}


// =====================================================
// BOTÓN ESPAÑOL
// =====================================================

if (btnES) {

    btnES.addEventListener("click", function () {

        aplicarIdioma("es");

    });

}


// =====================================================
// BOTÓN INGLÉS
// =====================================================

if (btnEN) {

    btnEN.addEventListener("click", function () {

        aplicarIdioma("en");

    });

}


// =====================================================
// CARGAR IDIOMA GUARDADO
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const idiomaGuardado =
            localStorage.getItem(
                "idiomaSmartDriver"
            ) || "es";

        aplicarIdioma(idiomaGuardado);

    }
);



// Esperar a que cargue todo el HTML
document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // CREAR MAPA
    // ==========================
    const map = L.map("map").setView([8.4273, -82.4308], 13);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "© OpenStreetMap"
        }
    ).addTo(map);

    // ==========================
    // TALLERES
    // (deben coincidir EXACTO con el data-nombre de las tarjetas en el HTML)
    // ==========================

    const talleres = [
    { nombre: "Taller Robinson", tipo: ["Mecánica General"], lat: 8.4322, lng: -82.4288, rating: 4.4, abiertoAhora: true, horario24: true },


    { nombre: "Alineamiento Automotriz", tipo: ["Mecánica General", "Electromecánica"], lat: 8.4314, lng: -82.4374, rating: 4.7, abiertoAhora: false, horario24: true },


    { nombre: "Auto Paint David", tipo: ["Enderezado y pintura"], lat: 8.4258, lng: -82.4325, rating: 4.2, abiertoAhora: false, horario24: false },


    { nombre: "Transmisiones Chiriquí", tipo: ["Transmisión"], lat: 8.4301, lng: -82.4262, rating: 4.5, abiertoAhora: true, horario24: false },

    
    { nombre: "Electromecánica Díaz", tipo: ["Electromecánica"], lat: 8.4246, lng: -82.4298, rating: 4.3, abiertoAhora: false, horario24: false },


    { nombre: "autoservicios Marconela", tipo: ["Mecanica General", "Electromecanica", "Enderezado y pintura", "Transmision"], lat: 8.428209, lng: -82.440923, rating: 4.1, abiertoAhora: false, horario24: false },


    { nombre: "Excel automotriz", tipo: ["Mecanica General", "Enderezado y pintura", "Transmision"], lat: 8.424659, lng: -82.432678, rating: 4.6, abiertoAhora: false, horario24: false },


    { nombre: "Motores japoneses, Chiriquí", tipo: ["Mecánica General", "Electromecánica", "Transmisión", "Enderezado y pintura"], lat: 8.435473, lng: -82.424074, rating: 4.8, abiertoAhora: false, horario24: false },


    { nombre: "Taller Riquinsa", tipo: ["Mecánica General", "Enderezado y pintura"], lat: 8.436147, lng: -82.430436, rating: 4.0, abiertoAhora: false, horario24: false },


    { nombre: "Taller HiG", tipo: ["Electromecánica", "Mecanica General", "Transmision"], lat: 8.433537, lng: -82.433687, rating: 4.4, abiertoAhora: false, horario24: false },


    { nombre: "Taller Ricardo Perez", tipo: ["Mecánica General", "Electromecánica", "Enderezado y pintura", "Transmisión"], lat: 8.445800, lng: -82.422684, rating: 4.9, abiertoAhora: false, horario24: false },


    { nombre: "Auto Centro Chiriquí", tipo: ["Mecánica General", "Transmisión"], lat: 8.443284, lng: -82.432641, rating: 4.3, abiertoAhora: false, horario24: false },

];


    let marcadores = [];
    let marcadoresPorNombre = {};

    let filtroServicioActivo = null;
    let filtroRatingActivo = null;

   // Nuevos filtros de horario
    let filtroAbiertoAhora = false;
    let filtro24Horas = false;

    function mostrarTalleres() {

        marcadores.forEach(m => map.removeLayer(m));
        marcadores = [];
        marcadoresPorNombre = {};

        talleres.forEach(t => {

            const pasaServicio =
             filtroServicioActivo === null || t.tipo.includes(filtroServicioActivo);

            const pasaRating =
             filtroRatingActivo === null || t.rating >= filtroRatingActivo;

            const pasaHorario =
               (!filtroAbiertoAhora || t.abiertoAhora) &&
                (!filtro24Horas || t.horario24);

              if (pasaServicio && pasaRating && pasaHorario) {

                const marker = L.marker([t.lat, t.lng])
                    .addTo(map)
                    .bindPopup("<b>" + t.nombre + "</b><br>" + t.tipo.join(", "));

                marcadores.push(marker);
                marcadoresPorNombre[t.nombre] = marker;
            }
        });
    }

    function filtrarTarjetas() {

        function filtrarTarjetas() {

    const tarjetas =
        document.querySelectorAll(".card-taller");

    tarjetas.forEach(card => {

        const tipos =
            (card.dataset.tipo || "")
            .split(",")
            .map(tipo => tipo.trim());

        const rating =
            parseFloat(card.dataset.rating);

        const abiertoAhora =
            card.dataset.abierto === "true";

        const horario24 =
            card.dataset.horario24 === "true";

        const pasaServicio =
            filtroServicioActivo === null ||
            tipos.includes(filtroServicioActivo);

        const pasaRating =
            filtroRatingActivo === null ||
            rating >= filtroRatingActivo;

        const pasaHorario =
            (!filtroAbiertoAhora || abiertoAhora) &&
            (!filtro24Horas || horario24);

        card.style.display =
            (pasaServicio &&
             pasaRating &&
             pasaHorario)
                 ? ""
                 : "none";

    });

}

    }

    function aplicarFiltros() {
        mostrarTalleres();
        filtrarTarjetas();
    }

    mostrarTalleres();

    // ==========================
    // FILTRO DE SERVICIO
    // ==========================

  // Solo los filtros de servicios
const filtrosServicio = document.querySelectorAll(".filtro-servicio");

filtrosServicio.forEach(filtro => {
    filtro.addEventListener("change", () => {

        // Solo un servicio activo
        filtrosServicio.forEach(f => {
            if (f !== filtro) f.checked = false;
        });

        filtroServicioActivo = filtro.checked
            ? filtro.dataset.tipo
            : null;

        aplicarFiltros();
    });
});

// Filtros de horario
const abiertoAhoraCheck = document.getElementById("abiertoAhora");
const horario24Check = document.getElementById("horario24");

[abiertoAhoraCheck, horario24Check]
    .filter(Boolean)
    .forEach(filtro => {
        filtro.addEventListener("change", () => {

            filtroAbiertoAhora = abiertoAhoraCheck.checked;
            filtro24Horas = horario24Check.checked;

            aplicarFiltros();
        });
    });

    // ==========================
    // FILTRO DE CALIFICACIÓN MÍNIMA
    // ==========================

    const filtrosRating = document.querySelectorAll(".rating-filter");
    const btnLimpiar =
document.getElementById("limpiarFiltros");

btnLimpiar.addEventListener("click", () => {

    filtrosServicio.forEach(
        f => f.checked = false
    );

    filtrosRating.forEach(
        f => f.checked = false
    );

    if (abiertoAhoraCheck)
        abiertoAhoraCheck.checked = false;

    if (horario24Check)
        horario24Check.checked = false;

    filtroServicioActivo = null;
    filtroRatingActivo = null;
    filtroAbiertoAhora = false;
    filtro24Horas = false;

    aplicarFiltros();

});


    // ==========================
    // LIMPIAR FILTROS
    // ==========================

    filtrosServicio.forEach(f => f.checked = false);
    filtrosRating.forEach(f => f.checked = false);

   if (abiertoAhoraCheck) abiertoAhoraCheck.checked = false;
   if (horario24Check) horario24Check.checked = false;

    filtroServicioActivo = null;
    filtroRatingActivo = null;
    filtroAbiertoAhora = false;
    filtro24Horas = false; 

    // Quita todos los filtros activos (usado antes de buscar por dirección,
    // para que el taller más cercano se calcule sobre todos los talleres)
    function mostrarTodosLosTalleres() {

        filtrosServicio.forEach(f => f.checked = false);
filtrosRating.forEach(f => f.checked = false);

if (abiertoAhoraCheck) abiertoAhoraCheck.checked = false;
if (horario24Check) horario24Check.checked = false;

filtroServicioActivo = null;
filtroRatingActivo = null;
filtroAbiertoAhora = false;
filtro24Horas = false;

    }

    // ==========================
    // BÚSQUEDA DE TALLERES (por nombre, con autocompletado)
    // ==========================

    const inputBusqueda = document.getElementById("busqueda");
    const listaSugerencias = document.getElementById("sugerencias");
    const btnBuscar = document.getElementById("btnBuscar");
    const cajaResultado = document.getElementById("resultadoBusqueda");

    let marcadorBusqueda = null; // pin de la dirección buscada / mi ubicación

    function irATaller(nombre) {

        const taller = talleres.find(t => t.nombre === nombre);
        const marker = marcadoresPorNombre[nombre];

        if (taller && marker) {
            map.setView([taller.lat, taller.lng], 16);
            marker.openPopup();
        }

        const tarjeta = document.querySelector('.card-taller[data-nombre="' + nombre + '"]');

        if (tarjeta) {
            tarjeta.style.display = "";
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
            tarjeta.classList.add("resaltado");
            setTimeout(() => tarjeta.classList.remove("resaltado"), 1500);
        }

        inputBusqueda.value = nombre;
        listaSugerencias.style.display = "none";
        ocultarMensaje();
    }

    inputBusqueda.addEventListener("input", () => {

        const texto = inputBusqueda.value.trim().toLowerCase();
        listaSugerencias.innerHTML = "";

        if (texto === "") {
            listaSugerencias.style.display = "none";
            return;
        }

        const coincidencias = talleres.filter(t =>
            t.nombre.toLowerCase().includes(texto)
        );

        if (coincidencias.length === 0) {
            listaSugerencias.style.display = "none";
            return;
        }

        coincidencias.forEach(t => {
            const li = document.createElement("li");
            li.textContent = t.nombre;
            li.addEventListener("click", () => irATaller(t.nombre));
            listaSugerencias.appendChild(li);
        });

        listaSugerencias.style.display = "block";
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search")) {
            listaSugerencias.style.display = "none";
        }
    });


    // ==========================
    // MENSAJE DE RESULTADO
    // ==========================

    function mostrarMensaje(texto, tipo) {

        cajaResultado.textContent = texto;
        cajaResultado.className = "resultado-busqueda visible" + (tipo ? " " + tipo : "");

    }

    function ocultarMensaje() {

        cajaResultado.className = "resultado-busqueda";
        cajaResultado.textContent = "";

    }


    // ==========================
    // DISTANCIA ENTRE DOS PUNTOS (fórmula de Haversine, en km)
    // ==========================

    function distanciaKm(lat1, lng1, lat2, lng2) {

        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;

        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) *
            Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) ** 2;

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;

    }


    // ==========================
    // ENCONTRAR EL TALLER MÁS CERCANO A UN PUNTO
    // ==========================

    function encontrarMasCercano(lat, lng) {

        let masCercano = null;
        let menorDistancia = Infinity;

        talleres.forEach(t => {

            const d = distanciaKm(lat, lng, t.lat, t.lng);

            if (d < menorDistancia) {
                menorDistancia = d;
                masCercano = t;
            }

        });

        return { taller: masCercano, distancia: menorDistancia };

    }


    // ==========================
    // GEOCODIFICAR UNA DIRECCIÓN ESCRITA
    // Usa el geocodificador gratuito de OpenStreetMap (Nominatim).
    // ==========================

    async function geocodificarDireccion(texto) {

        const consulta = encodeURIComponent(texto + ", David, Chiriquí, Panamá");
        const url =
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=pa&q=${consulta}`;

        const respuesta = await fetch(url, {
            headers: { "Accept-Language": "es" }
        });

        if (!respuesta.ok) {
            throw new Error("Error al consultar el geocodificador");
        }

        const datos = await respuesta.json();

        if (datos.length === 0) {
            return null;
        }

        return {
            lat: parseFloat(datos[0].lat),
            lng: parseFloat(datos[0].lon)
        };

    }


    function limpiarMarcadorBusqueda() {

        if (marcadorBusqueda) {
            map.removeLayer(marcadorBusqueda);
            marcadorBusqueda = null;
        }

    }


    // ==========================
    // RESALTAR EL TALLER MÁS CERCANO A UN PUNTO DE REFERENCIA
    // (usado tanto por la búsqueda de dirección como por "Mi ubicación")
    // ==========================

    function resaltarMasCercano(lat, lng, etiquetaPunto) {

        // Quita filtros activos y muestra todos los talleres, para
        // calcular el más cercano sobre el conjunto completo
        mostrarTodosLosTalleres();

        // Pin del punto de referencia (dirección buscada / mi ubicación)
        limpiarMarcadorBusqueda();

        marcadorBusqueda = L.circleMarker([lat, lng], {
            radius: 9,
            color: "#B02A2A",
            fillColor: "#E05757",
            fillOpacity: 0.9,
            weight: 2
        })
            .addTo(map)
            .bindPopup("<b>📍 " + etiquetaPunto + "</b>");

        const { taller, distancia } = encontrarMasCercano(lat, lng);

        if (!taller) {
            return;
        }

        // Resaltar la tarjeta correspondiente
        document.querySelectorAll(".card-taller.resaltado")
            .forEach(t => t.classList.remove("resaltado"));

        const tarjeta = document.querySelector('.card-taller[data-nombre="' + taller.nombre + '"]');

        if (tarjeta) {
            tarjeta.classList.add("resaltado");
            tarjeta.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        // Abrir el popup del marcador más cercano
        const marker = marcadoresPorNombre[taller.nombre];

        if (marker) {
            marker.openPopup();
        }

        // Encuadrar el mapa para que se vean ambos puntos
        if (marker) {
            const grupo = L.featureGroup([marcadorBusqueda, marker]);
            map.fitBounds(grupo.getBounds().pad(0.4));
        }

        mostrarMensaje(
            "El taller más cercano es \"" + taller.nombre + "\", a " +
            distancia.toFixed(1) + " km."
        );

    }


    // ==========================
    // MANEJAR BÚSQUEDA (botón "Buscar" / tecla Enter)
    // 1) Si el texto coincide con el nombre de algún taller, se va
    //    directo a esa tarjeta/marcador (igual que antes).
    // 2) Si no coincide con ningún nombre, se interpreta como una
    //    dirección: se geocodifica y se resalta el taller más cercano.
    // ==========================

    async function manejarBusqueda() {

        const texto = inputBusqueda.value.trim();

        if (!texto) {
            return;
        }

        const coincidencia = talleres.find(t =>
            t.nombre.toLowerCase().includes(texto.toLowerCase())
        );

        if (coincidencia) {
            irATaller(coincidencia.nombre);
            return;
        }

        listaSugerencias.style.display = "none";
        mostrarMensaje("Buscando \"" + texto + "\"...", "cargando");

        try {

            const coords = await geocodificarDireccion(texto);

            if (!coords) {
                mostrarMensaje(
                    "No se pudo encontrar esa dirección. Intenta ser más específico.",
                    "error"
                );
                return;
            }

            resaltarMasCercano(coords.lat, coords.lng, "Dirección buscada");

        } catch (error) {

            console.error(error);
            mostrarMensaje(
                "Ocurrió un error al buscar esa dirección. Intenta de nuevo.",
                "error"
            );

        }

    }

    inputBusqueda.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            manejarBusqueda();
        }
    });

    btnBuscar.addEventListener("click", manejarBusqueda);


    // ==========================
    // MI UBICACIÓN
    // También resalta el taller más cercano al usuario
    // ==========================

    document.getElementById("miUbicacion").addEventListener("click", () => {

        if (!navigator.geolocation) {

            alert("Tu navegador no soporta geolocalización.");

            return;

        }

        navigator.geolocation.getCurrentPosition(

            function (pos) {

                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;

                resaltarMasCercano(lat, lng, "Mi ubicación");

            },

            function (error) {

                alert("No fue posible obtener tu ubicación.");

                console.error(error);

            },

            {
                enableHighAccuracy: true,
                timeout: 10000
            }

        );

    });

});