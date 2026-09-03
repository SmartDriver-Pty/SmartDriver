// =====================================================
// SMARTDRIVER - LLANTAS Y REPUESTOS
// =====================================================


// =====================================================
// BOTONES DE IDIOMA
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

        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",

        titulo: "LLANTAS Y REPUESTOS EN PANAMÁ",
        texto: "Encuentra llantas y repuestos cerca de ti.",

        ubicacion: "Ciudad de David, Chiriquí",
        busqueda: "Buscar por nombre o por dirección",
        miUbicacion: "Llantería más cercana",

        tipoCategoria: "Categoría",
        llantas: "Llantas",
        repuestos: "Repuestos",

        horarioAtencion: "Horario de Atención",
        abiertoahora: "Abierto ahora",
        veinticuatrohoras: "24 Horas",

        calificacionMinima: "Calificación Mínima",
        limpiarFiltros: "Limpiar Filtros",

        titulo1: "Llantas La Económica",
        categoria: "Llantería",
        direccion: "Av. Central, David, Provincia de Chiriquí",
        horario: "Abierto las 24 horas",

        titulo2: "Linglong",
        categoria2: "Llantería",
        direccion2: "Carr. Panamericana, David, Provincia de Chiriquí",
        horario2: "Abierto • Cierra a las 5PM",

        titulo3: "KOSMOLLANTAS",
        categoria3: "Llantería",
        direccion3: "Avenida Principal, David, Provincia de Chiriquí",
        horario3: "Abierto • Cierra a las 6PM",

        titulo4: "Repuestos Atlántico",
        categoria4: "Repuestos",
        direccion4: "Av. Tomás Armuelles, David, Provincia de Chiriquí",
        horario4: "Abierto • Cierra a las 5PM",

        titulo5: "Auto Repuesto y Accesorios David",
        categoria5: "Repuestos",
        direccion5: "David, Provincia de Chiriquí",
        horario5: "Abierto • Cierra a las 6PM",

        titulo6: "Auto Partes Las Américas",
        categoria6: "Repuestos",
        direccion6: "Calle 2da Oeste, Doleguita, David, Provincia de Chiriquí",
        horario6: "Abierto • Cierra a las 6PM",

        titulo7: "Auto Partes Axel",
        categoria7: "Repuestos",
        direccion7: "David, Provincia de Chiriquí",
        horario7: "Abierto • Cierra a las 6:30PM",

        contactoTag: "CONTACTO",
        contactoTitle: "Estamos para ayudarte",
        contactoDescription:
            "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",
        direccionTitle: "Dirección",
        direccionDescription: "Centro Supérate David FEGRJ",
        telefonoTitle: "Teléfono",
        correoTitle: "Correo",

        footerDescription: "Conduce informado, llega seguro",
        horarioTitle: "Lunes a Viernes",
        copy: "Copyright@SmartDriver"
    },


    // =================================================
    // INGLÉS
    // =================================================

    en: {

        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        titulo: "TIRES AND AUTO PARTS IN PANAMA",
        texto: "Find tires and auto parts near you.",

        ubicacion: "David City, Chiriquí",
        busqueda: "Search by name or address",
        miUbicacion: "Nearest tire shop",

        tipoCategoria: "Category",
        llantas: "Tires",
        repuestos: "Auto Parts",

        horarioAtencion: "Business Hours",
        abiertoahora: "Open now",
        veinticuatrohoras: "24 Hours",

        calificacionMinima: "Minimum Rating",
        limpiarFiltros: "Clear Filters",

        titulo1: "Llantas La Económica",
        categoria: "Tire Shop",
        direccion: "Central Avenue, David, Chiriquí Province",
        horario: "Open 24 Hours",

        titulo2: "Linglong",
        categoria2: "Tire Shop",
        direccion2: "Pan-American Highway, David, Chiriquí Province",
        horario2: "Open • Closes at 5:00 PM",

        titulo3: "KOSMOLLANTAS",
        categoria3: "Tire Shop",
        direccion3: "Main Avenue, David, Chiriquí Province",
        horario3: "Open • Closes at 6:00 PM",

        titulo4: "Atlantic Auto Parts",
        categoria4: "Auto Parts",
        direccion4: "Tomás Armuelles Avenue, David, Chiriquí Province",
        horario4: "Open • Closes at 5:00 PM",

        titulo5: "Auto Parts and Accessories David",
        categoria5: "Auto Parts",
        direccion5: "David, Chiriquí Province",
        horario5: "Open • Closes at 6:00 PM",

        titulo6: "Auto Partes Las Américas",
        categoria6: "Auto Parts",
        direccion6:
            "2nd West Street, Doleguita, David, Chiriquí Province",
        horario6: "Open • Closes at 6:00 PM",

        titulo7: "Auto Partes Axel",
        categoria7: "Auto Parts",
        direccion7: "David, Chiriquí Province",
        horario7: "Open • Closes at 6:30 PM",

        contactoTag: "CONTACT",
        contactoTitle: "We're here to help",
        contactoDescription:
            "Do you have questions or want more information about our vehicles and services?",
        direccionTitle: "Address",
        direccionDescription: "Supérate David FEGRJ Center",
        telefonoTitle: "Phone",
        correoTitle: "Email",

        footerDescription: "Drive informed, arrive safely",
        horarioTitle: "Monday to Friday",
        copy: "Copyright@SmartDriver"
    }
};


// =====================================================
// CHECKBOXES QUE TIENEN TEXTO DENTRO DE SPAN
// =====================================================

const idsConCheckbox = [
    "llantas",
    "repuestos",
    "abiertoahora",
    "veinticuatrohoras"
];


// =====================================================
// TRADUCIR LABEL CON CHECKBOX
// =====================================================

function traducirLabelConCheckbox(id, texto) {

    const label = document.getElementById(id);

    if (!label) return;

    const span = label.querySelector("span");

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

    localStorage.setItem("idiomaSmartDriver", idioma);

    document.documentElement.lang = idioma;

    Object.keys(textos).forEach(id => {

        if (id === "busqueda") {
            return;
        }

        if (idsConCheckbox.includes(id)) {

            traducirLabelConCheckbox(id, textos[id]);

            return;
        }

        const elemento = document.getElementById(id);

        if (!elemento) return;

        elemento.textContent = textos[id];

    });


    // Placeholder del buscador

    const buscador = document.getElementById("busqueda");

    if (buscador) {
        buscador.placeholder = textos.busqueda;
    }


    // Actualizar horarios dinámicos

    if (typeof window.actualizarEstadosHorarios === "function") {
        window.actualizarEstadosHorarios();
    }
}


// =====================================================
// BOTÓN ESPAÑOL
// =====================================================

if (btnES) {

    btnES.addEventListener("click", () => {

        aplicarIdioma("es");

    });

}


// =====================================================
// BOTÓN INGLÉS
// =====================================================

if (btnEN) {

    btnEN.addEventListener("click", () => {

        aplicarIdioma("en");

    });

}


// =====================================================
// CARGAR IDIOMA GUARDADO
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    const idiomaGuardado =
        localStorage.getItem("idiomaSmartDriver") || "es";

    aplicarIdioma(idiomaGuardado);

});


// =====================================================
// INICIAR MAPA
// =====================================================

document.addEventListener("DOMContentLoaded", () => {


    // =================================================
    // MAPA
    // =================================================

    const map = L.map("map").setView(
        [8.4273, -82.4308],
        13
    );


    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "© OpenStreetMap"
        }
    ).addTo(map);


    // =================================================
    // NEGOCIOS
    // =================================================

    const llantasRepuestos = [

        {
            nombre: "Llantas La Económica",
            tipo: ["Llantas"],

            lat: 8.434065,
            lng: -82.425621,

            horario: "24 horas",

            apertura: 0,
            cierre: 0,

            horario24: true
        },


        {
            nombre: "Linglong",
            tipo: ["Llantas"],

            lat: 8.441936,
            lng: -82.433147,

            horario: "8:00 a. m. - 5:00 p. m.",

            apertura: 8 * 60,
            cierre: 17 * 60,

            horario24: false
        },


        {
            nombre: "KOSMOLLANTAS",
            tipo: ["Llantas"],

            lat: 8.423157,
            lng: -82.429958,

            horario: "8:00 a. m. - 6:00 p. m.",

            apertura: 8 * 60,
            cierre: 18 * 60,

            horario24: false
        },


        {
            nombre: "Repuestos Atlantico",
            tipo: ["Repuestos"],

            lat: 8.427856,
            lng: -82.438772,

            horario: "8:00 a. m. - 5:00 p. m.",

            apertura: 8 * 60,
            cierre: 17 * 60,

            horario24: false
        },


        {
            nombre: "Auto Repuesto y Accesorios David",
            tipo: ["Repuestos"],

            lat: 8.439406,
            lng: -82.423912,

            horario: "8:00 a. m. - 5:50 p. m.",

            apertura: 8 * 60,
            cierre: 17 * 60 + 50,

            horario24: false
        },


        {
            nombre: "Auto Partes Las Américas",
            tipo: ["Repuestos"],

            lat: 8.434763,
            lng: -82.427516,

            horario: "8:00 a. m. - 6:00 p. m.",

            apertura: 8 * 60,
            cierre: 18 * 60,

            horario24: false
        },


        {
            nombre: "Auto Partes Axel",
            tipo: ["Repuestos"],

            lat: 8.428659,
            lng: -82.438805,

            horario: "8:30 a. m. - 6:30 p. m.",

            apertura: 8 * 60 + 30,
            cierre: 18 * 60 + 30,

            horario24: false
        }

    ];


    // =================================================
    // VARIABLES
    // =================================================

    let marcadores = [];

    let marcadoresPorNombre = {};

    let marcadorBusquedaLlantas = null;

    let filtroAbiertoAhora = false;

    let filtro24Horas = false;


    const tarjetasLlantas =
        Array.from(
            document.querySelectorAll(".card-llanta")
        );


    const filtros =
        document.querySelectorAll(".categoria-filter");


    const ratingChecksLlantas =
        document.querySelectorAll(".rating-filter");


    const abiertoAhoraCheckLlantas =
        document.getElementById("abiertoAhora");


    const horario24CheckLlantas =
        document.getElementById("horario24");


    const inputBuscarLlantas =
        document.getElementById("busqueda");


    const listaSugerenciasLlantas =
        document.getElementById("sugerencias");


    const btnBuscarLlantas =
        document.getElementById("btnBuscar");


    const cajaResultadoLlantas =
        document.getElementById("resultadoBusqueda");


    // =================================================
    // CALCULAR HORA ACTUAL
    // =================================================

    function minutosActuales() {

        const ahora = new Date();

        return (
            ahora.getHours() * 60 +
            ahora.getMinutes()
        );
    }


    // =================================================
    // SABER SI ESTÁ ABIERTO AHORA
    // =================================================

    function estaAbiertoAhora(negocio) {

        // 24 horas = siempre abierto

        if (negocio.horario24) {
            return true;
        }


        const actual = minutosActuales();


        // Horario normal

        if (negocio.apertura < negocio.cierre) {

            return (
                actual >= negocio.apertura &&
                actual < negocio.cierre
            );

        }


        // Horario que cruza medianoche

        return (
            actual >= negocio.apertura ||
            actual < negocio.cierre
        );
    }


    // =================================================
    // FORMATEAR HORA
    // =================================================

    function formatearHora(minutos) {

        const horas24 =
            Math.floor(minutos / 60);

        const minutosHora =
            minutos % 60;

        const idioma =
            document.documentElement.lang || "es";


        let horas12 =
            horas24 % 12;


        if (horas12 === 0) {
            horas12 = 12;
        }


        const mm =
            String(minutosHora).padStart(2, "0");


        if (idioma === "en") {

            const periodo =
                horas24 >= 12 ? "PM" : "AM";

            return `${horas12}:${mm} ${periodo}`;
        }


        const periodo =
            horas24 >= 12 ? "p. m." : "a. m.";

        return `${horas12}:${mm} ${periodo}`;
    }


    // =================================================
    // TEXTO DEL ESTADO
    // =================================================

    function textoEstadoHorario(negocio) {

        const idioma =
            document.documentElement.lang || "es";


        // 24 HORAS

        if (negocio.horario24) {

            return idioma === "en"
                ? "Open 24 Hours"
                : "Abierto las 24 horas";
        }


        // ESTÁ ABIERTO

        if (estaAbiertoAhora(negocio)) {

            return idioma === "en"

                ? `Open • Closes at ${formatearHora(negocio.cierre)}`

                : `Abierto • Cierra a las ${formatearHora(negocio.cierre)}`;
        }


        // ESTÁ CERRADO

        return idioma === "en"

            ? `Closed • Opens at ${formatearHora(negocio.apertura)}`

            : `Cerrado • Abre a las ${formatearHora(negocio.apertura)}`;
    }


    // =================================================
    // ACTUALIZAR HORARIOS DE LAS TARJETAS
    // =================================================

    window.actualizarEstadosHorarios =
        function actualizarEstadosHorarios() {

            tarjetasLlantas.forEach(card => {

                const nombre =
                    card.dataset.nombre.toLowerCase();


                const negocio =
                    llantasRepuestos.find(
                        l =>
                            l.nombre.toLowerCase() === nombre
                    );


                if (!negocio) return;


                const horario =
                    card.querySelector(".info h3");


                if (horario) {

                    horario.textContent =
                        textoEstadoHorario(negocio);

                }


                // También actualizar data-abierto
                // para mantener sincronizado el HTML

                card.dataset.abierto =
                    estaAbiertoAhora(negocio)
                        ? "true"
                        : "false";


                card.dataset.horario24 =
                    negocio.horario24
                        ? "true"
                        : "false";

            });

        };


    // =================================================
    // MOSTRAR NEGOCIOS EN EL MAPA
    // =================================================

    function mostrarLlantasRepuestos(
        filtro = null
    ) {


        // Eliminar marcadores anteriores

        marcadores.forEach(marker => {

            map.removeLayer(marker);

        });


        marcadores = [];

        marcadoresPorNombre = {};


        llantasRepuestos.forEach(negocio => {


            const pasaServicio =
                filtro === null ||
                negocio.tipo.includes(filtro);


            const pasaHorario =

                (!filtroAbiertoAhora ||
                    estaAbiertoAhora(negocio))

                &&

                (!filtro24Horas ||
                    negocio.horario24);


            if (
                pasaServicio &&
                pasaHorario
            ) {


                const marker =
                    L.marker([
                        negocio.lat,
                        negocio.lng
                    ])

                    .addTo(map)

                    .bindPopup(

                        "<b>" +
                        negocio.nombre +
                        "</b><br><br>" +

                        "<b>Categoría:</b><br>" +

                        negocio.tipo.join("<br>") +

                        "<br><br>" +

                        "<b>Estado:</b><br>" +

                        textoEstadoHorario(negocio) +

                        "<br><br>" +

                        "<b>Horario:</b><br>" +

                        negocio.horario

                    );


                marcadores.push(marker);


                marcadoresPorNombre[
                    negocio.nombre
                ] = marker;

            }

        });

    }


    // Mostrar todos inicialmente

    mostrarLlantasRepuestos();


    // =================================================
    // FILTROS DE CATEGORÍA
    // =================================================

    filtros.forEach(filtro => {

        filtro.addEventListener(
            "change",
            () => {


                // Solo una categoría activa

                filtros.forEach(f => {

                    if (f !== filtro) {
                        f.checked = false;
                    }

                });


                const categoria =
                    filtro.checked
                        ? filtro.value
                        : null;


                mostrarLlantasRepuestos(
                    categoria
                );


                filtrarTarjetasLlantas();

            }
        );

    });


    // =================================================
    // FILTROS DE HORARIO
    // =================================================

    [
        abiertoAhoraCheckLlantas,
        horario24CheckLlantas
    ]

        .filter(Boolean)

        .forEach(check => {

            check.addEventListener(
                "change",
                () => {


                    filtroAbiertoAhora =
                        abiertoAhoraCheckLlantas
                            ? abiertoAhoraCheckLlantas.checked
                            : false;


                    filtro24Horas =
                        horario24CheckLlantas
                            ? horario24CheckLlantas.checked
                            : false;


                    const categoriaActiva =
                        document.querySelector(
                            ".categoria-filter:checked"
                        );


                    mostrarLlantasRepuestos(

                        categoriaActiva
                            ? categoriaActiva.value
                            : null

                    );


                    filtrarTarjetasLlantas();

                }
            );

        });


    // =================================================
    // MOSTRAR TODOS LOS NEGOCIOS
    // =================================================

    function mostrarTodosLosLlantasRepuestos() {


        filtros.forEach(f => {

            f.checked = false;

        });


        ratingChecksLlantas.forEach(c => {

            c.checked = false;

        });


        if (abiertoAhoraCheckLlantas) {
            abiertoAhoraCheckLlantas.checked = false;
        }


        if (horario24CheckLlantas) {
            horario24CheckLlantas.checked = false;
        }


        filtroAbiertoAhora = false;

        filtro24Horas = false;


        mostrarLlantasRepuestos();

        filtrarTarjetasLlantas();

    }


    // =================================================
    // MI UBICACIÓN
    // =================================================

    const botonMiUbicacion =
        document.getElementById("miUbicacion");


    if (botonMiUbicacion) {

        botonMiUbicacion.addEventListener(
            "click",
            () => {


                if (!navigator.geolocation) {

                    alert(
                        "Tu navegador no soporta geolocalización."
                    );

                    return;
                }


                navigator.geolocation.getCurrentPosition(

                    position => {

                        const lat =
                            position.coords.latitude;

                        const lng =
                            position.coords.longitude;


                        resaltarMasCercanoLlantas(
                            lat,
                            lng,
                            "Mi ubicación"
                        );

                    },


                    error => {

                        alert(
                            "No fue posible obtener tu ubicación."
                        );

                        console.error(error);

                    },


                    {
                        enableHighAccuracy: true,
                        timeout: 10000
                    }

                );

            }
        );

    }


    // =================================================
    // BUSCADOR
    // =================================================

    function obtenerCoincidenciasLlantas(texto) {

        const busqueda =
            texto.toLowerCase().trim();


        if (!busqueda) {
            return [];
        }


        return tarjetasLlantas

            .map(card =>
                card.dataset.nombre
            )

            .filter(nombre =>
                nombre
                    .toLowerCase()
                    .includes(busqueda)
            );
    }


    // =================================================
    // MOSTRAR SUGERENCIAS
    // =================================================

    function mostrarSugerenciasLlantas(nombres) {

        listaSugerenciasLlantas.innerHTML = "";


        if (nombres.length === 0) {

            listaSugerenciasLlantas.style.display =
                "none";

            return;
        }


        nombres.forEach(nombre => {

            const li =
                document.createElement("li");


            li.textContent = nombre;


            li.addEventListener(
                "click",
                () => {

                    inputBuscarLlantas.value =
                        nombre;

                    ocultarSugerenciasLlantas();

                    irATarjetaLlantas(nombre);

                }
            );


            listaSugerenciasLlantas.appendChild(li);

        });


        listaSugerenciasLlantas.style.display =
            "block";

    }


    // =================================================
    // OCULTAR SUGERENCIAS
    // =================================================

    function ocultarSugerenciasLlantas() {

        listaSugerenciasLlantas.style.display =
            "none";

        listaSugerenciasLlantas.innerHTML = "";

    }


    // =================================================
    // IR A UNA TARJETA
    // =================================================

    function irATarjetaLlantas(texto) {

        const busqueda =
            texto.toLowerCase().trim();


        if (!busqueda) {
            return false;
        }


        tarjetasLlantas.forEach(card => {

            card.classList.remove(
                "resaltado"
            );

        });


        const objetivo =

            tarjetasLlantas.find(
                card =>
                    card.dataset.nombre
                        .toLowerCase() === busqueda
            )

            ||

            tarjetasLlantas.find(
                card =>
                    card.dataset.nombre
                        .toLowerCase()
                        .includes(busqueda)
            );


        if (!objetivo) {
            return false;
        }


        objetivo.style.display =
            "flex";


        objetivo.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


        objetivo.classList.add(
            "resaltado"
        );


        setTimeout(() => {

            objetivo.classList.remove(
                "resaltado"
            );

        }, 2500);


        const marker =
            marcadoresPorNombre[
                objetivo.dataset.nombre
            ];


        if (marker) {

            map.setView(
                marker.getLatLng(),
                16
            );

            marker.openPopup();

        }


        inputBuscarLlantas.value =
            objetivo.dataset.nombre;


        ocultarMensajeLlantas();


        return true;

    }


    // =================================================
    // MENSAJES DE RESULTADO
    // =================================================

    function mostrarMensajeLlantas(
        texto,
        tipo
    ) {

        cajaResultadoLlantas.textContent =
            texto;


        cajaResultadoLlantas.className =
            "resultado-busqueda visible" +
            (tipo ? " " + tipo : "");

    }


    function ocultarMensajeLlantas() {

        cajaResultadoLlantas.className =
            "resultado-busqueda";

        cajaResultadoLlantas.textContent = "";

    }


    // =================================================
    // DISTANCIA HAVERSINE
    // =================================================

    function distanciaKmLlantas(
        lat1,
        lng1,
        lat2,
        lng2
    ) {

        const R = 6371;


        const dLat =
            (lat2 - lat1) *
            Math.PI / 180;


        const dLng =
            (lng2 - lng1) *
            Math.PI / 180;


        const a =

            Math.sin(dLat / 2) ** 2

            +

            Math.cos(
                lat1 * Math.PI / 180
            )

            *

            Math.cos(
                lat2 * Math.PI / 180
            )

            *

            Math.sin(dLng / 2) ** 2;


        const c =
            2 *
            Math.atan2(
                Math.sqrt(a),
                Math.sqrt(1 - a)
            );


        return R * c;

    }


    // =================================================
    // ENCONTRAR NEGOCIO MÁS CERCANO
    // =================================================

    function encontrarMasCercanoLlantas(
        lat,
        lng
    ) {

        let masCercano = null;

        let menorDistancia =
            Infinity;


        llantasRepuestos.forEach(
            negocio => {


                const distancia =
                    distanciaKmLlantas(
                        lat,
                        lng,
                        negocio.lat,
                        negocio.lng
                    );


                if (
                    distancia <
                    menorDistancia
                ) {

                    menorDistancia =
                        distancia;

                    masCercano =
                        negocio;

                }

            }
        );


        return {
            negocio: masCercano,
            distancia: menorDistancia
        };

    }


    // =================================================
    // GEOCODIFICAR DIRECCIÓN
    // =================================================

    async function geocodificarDireccionLlantas(
        texto
    ) {

        const consulta =
            encodeURIComponent(
                texto +
                ", David, Chiriquí, Panamá"
            );


        const url =
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=pa&q=${consulta}`;


        const respuesta =
            await fetch(
                url,
                {
                    headers: {
                        "Accept-Language": "es"
                    }
                }
            );


        if (!respuesta.ok) {

            throw new Error(
                "Error al consultar el geocodificador"
            );

        }


        const datos =
            await respuesta.json();


        if (datos.length === 0) {
            return null;
        }


        return {

            lat:
                parseFloat(
                    datos[0].lat
                ),

            lng:
                parseFloat(
                    datos[0].lon
                )

        };

    }


    // =================================================
    // LIMPIAR MARCADOR DE BÚSQUEDA
    // =================================================

    function limpiarMarcadorBusquedaLlantas() {

        if (marcadorBusquedaLlantas) {

            map.removeLayer(
                marcadorBusquedaLlantas
            );

            marcadorBusquedaLlantas = null;

        }

    }


    // =================================================
    // RESALTAR NEGOCIO MÁS CERCANO
    // =================================================

    function resaltarMasCercanoLlantas(
        lat,
        lng,
        etiquetaPunto
    ) {


        // Quitamos filtros para buscar
        // entre todos los negocios

        mostrarTodosLosLlantasRepuestos();


        limpiarMarcadorBusquedaLlantas();


        marcadorBusquedaLlantas =
            L.circleMarker(
                [lat, lng],
                {
                    radius: 9,
                    color: "#B02A2A",
                    fillColor: "#E05757",
                    fillOpacity: 0.9,
                    weight: 2
                }
            )

            .addTo(map)

            .bindPopup(
                "<b>📍 " +
                etiquetaPunto +
                "</b>"
            );


        const resultado =
            encontrarMasCercanoLlantas(
                lat,
                lng
            );


        const negocio =
            resultado.negocio;


        const distancia =
            resultado.distancia;


        if (!negocio) {
            return;
        }


        // Resaltar tarjeta

        tarjetasLlantas.forEach(card => {

            card.classList.remove(
                "resaltado"
            );

        });


        const tarjeta =
            document.querySelector(
                '.card-llanta[data-nombre="' +
                negocio.nombre +
                '"]'
            );


        if (tarjeta) {

            tarjeta.style.display =
                "flex";


            tarjeta.classList.add(
                "resaltado"
            );


            tarjeta.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });


            setTimeout(() => {

                tarjeta.classList.remove(
                    "resaltado"
                );

            }, 2500);

        }


        // Marcador del negocio

        const marker =
            marcadoresPorNombre[
                negocio.nombre
            ];


        if (marker) {

            marker.openPopup();

        }


        // Mostrar ambos puntos

        if (marker) {

            const grupo =
                L.featureGroup([
                    marcadorBusquedaLlantas,
                    marker
                ]);


            map.fitBounds(
                grupo
                    .getBounds()
                    .pad(0.4)
            );

        }


        mostrarMensajeLlantas(

            "El negocio más cercano es \"" +
            negocio.nombre +
            "\", a " +
            distancia.toFixed(1) +
            " km."

        );

    }


    // =================================================
    // MANEJAR BÚSQUEDA
    // =================================================

    async function manejarBusquedaLlantas() {

        const texto =
            inputBuscarLlantas.value.trim();


        if (!texto) {
            return;
        }


        ocultarSugerenciasLlantas();


        // Primero busca por nombre

        const encontrado =
            irATarjetaLlantas(texto);


        if (encontrado) {
            return;
        }


        // Si no es un negocio,
        // buscar como dirección

        mostrarMensajeLlantas(
            `Buscando "${texto}"...`,
            "cargando"
        );


        try {

            const coords =
                await geocodificarDireccionLlantas(
                    texto
                );


            if (!coords) {

                mostrarMensajeLlantas(
                    "No se pudo encontrar esa dirección. Intenta ser más específico.",
                    "error"
                );

                return;
            }


            resaltarMasCercanoLlantas(
                coords.lat,
                coords.lng,
                "Dirección buscada"
            );

        }


        catch (error) {

            console.error(error);


            mostrarMensajeLlantas(
                "Ocurrió un error al buscar esa dirección. Intenta de nuevo.",
                "error"
            );

        }

    }


    // =================================================
    // EVENTOS DEL BUSCADOR
    // =================================================

    if (inputBuscarLlantas) {


        inputBuscarLlantas.addEventListener(
            "input",
            event => {

                mostrarSugerenciasLlantas(
                    obtenerCoincidenciasLlantas(
                        event.target.value
                    )
                );

            }
        );


        inputBuscarLlantas.addEventListener(
            "keydown",
            event => {


                if (event.key === "Enter") {

                    event.preventDefault();

                    manejarBusquedaLlantas();

                }


                if (event.key === "Escape") {

                    ocultarSugerenciasLlantas();

                }

            }
        );

    }


    if (btnBuscarLlantas) {

        btnBuscarLlantas.addEventListener(
            "click",
            () => {

                manejarBusquedaLlantas();

            }
        );

    }


    document.addEventListener(
        "click",
        event => {

            if (
                !event.target.closest(".search")
            ) {

                ocultarSugerenciasLlantas();

            }

        }
    );


    // =================================================
    // FILTRO DE CALIFICACIÓN
    // =================================================

    ratingChecksLlantas.forEach(check => {

        check.addEventListener(
            "change",
            () => {


                // Solo una calificación activa

                ratingChecksLlantas.forEach(
                    otro => {

                        if (otro !== check) {

                            otro.checked =
                                false;

                        }

                    }
                );


                filtrarTarjetasLlantas();

            }
        );

    });


    // =================================================
    // FILTRAR TARJETAS
    // =================================================

    function filtrarTarjetasLlantas() {


        const filtroCategoriaActivo =
            document.querySelector(
                ".categoria-filter:checked"
            );


        const categoriaActiva =
            filtroCategoriaActivo
                ? filtroCategoriaActivo.value
                : null;


        const ratingActivos =
            Array.from(
                ratingChecksLlantas
            )

                .filter(
                    check =>
                        check.checked
                )

                .map(
                    check =>
                        parseInt(
                            check.value
                        )
                );


        tarjetasLlantas.forEach(card => {


            const categoria =
                card.dataset.tipo;


            const rating =
                parseFloat(
                    card.dataset.rating
                );


            const negocio =
                llantasRepuestos.find(
                    negocio =>
                        negocio.nombre
                            .toLowerCase() ===
                        card.dataset.nombre
                            .toLowerCase()
                );


            const abierto =
                negocio
                    ? estaAbiertoAhora(negocio)
                    : false;


            const horario24 =
                negocio
                    ? negocio.horario24
                    : false;


            const pasaCategoria =

                categoriaActiva === null ||

                categoria ===
                    categoriaActiva;


            const pasaRating =

                ratingActivos.length === 0 ||

                ratingActivos.some(
                    valor =>
                        rating >= valor
                );


            // AQUÍ ESTÁ LA CORRECCIÓN PRINCIPAL:
            // ya no usamos data-abierto="true"
            // como valor fijo.
            // Se calcula con la hora actual.

            const pasaHorario =

                (!filtroAbiertoAhora ||
                    abierto)

                &&

                (!filtro24Horas ||
                    horario24);


            const mostrar =

                pasaCategoria &&

                pasaRating &&

                pasaHorario;


            card.style.display =
                mostrar
                    ? "flex"
                    : "none";

        });

    }


    // =================================================
    // ACTUALIZAR ESTADO INICIAL
    // =================================================

    actualizarEstadosHorarios();


    filtrarTarjetasLlantas();


    // =================================================
    // ACTUALIZAR AUTOMÁTICAMENTE CADA MINUTO
    // =================================================

    setInterval(
        () => {


            // Actualizar "Abierto/Cerrado"

            actualizarEstadosHorarios();


            // Mantener filtros

            const categoriaActiva =
                document.querySelector(
                    ".categoria-filter:checked"
                );


            mostrarLlantasRepuestos(

                categoriaActiva
                    ? categoriaActiva.value
                    : null

            );


            filtrarTarjetasLlantas();

        },

        60000

    );


    // =================================================
    // BOTÓN LIMPIAR FILTROS
    // =================================================

    const btnLimpiarLlantas =
        document.getElementById(
            "limpiarFiltros"
        );


    if (btnLimpiarLlantas) {

        btnLimpiarLlantas.addEventListener(
            "click",
            () => {


                filtros.forEach(
                    filtro => {

                        filtro.checked =
                            false;

                    }
                );


                ratingChecksLlantas.forEach(
                    check => {

                        check.checked =
                            false;

                    }
                );


                if (
                    abiertoAhoraCheckLlantas
                ) {

                    abiertoAhoraCheckLlantas.checked =
                        false;

                }


                if (
                    horario24CheckLlantas
                ) {

                    horario24CheckLlantas.checked =
                        false;

                }


                filtroAbiertoAhora =
                    false;


                filtro24Horas =
                    false;


                mostrarLlantasRepuestos();


                filtrarTarjetasLlantas();


                limpiarMarcadorBusquedaLlantas();


                ocultarMensajeLlantas();

            }
        );

    }

});