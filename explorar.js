/* =========================================
   TRADUCCIONES SEQUOIA 2026
   (claves alineadas 1:1 con los id del HTML)
========================================= */

const translations = {
    es: {
        /* NAVBAR */
        "navinicio": "INICIO",
        "navcatalogo": "CATÁLOGO",
        "navrecursos": "RECURSOS",
        "navcontacto": "CONTACTO",

        /* HERO */
        "titulo-sequoia": "SEQUOIA 2026",
        "msrp": "MSRP Inicial: $65,025",
        "descripcion-sequoia": "DESDE LA CIUDAD HASTA TODO EL PAÍS",

        /* COLOR */
        "cambia-color": "< Cambia el color >",

        /* GALERÍA */
        "descripcion-sequoia2": "Naturalmente fuerte por dentro y por fuera",

        /* TABS */
        "interiorTab": "INTERIOR",
        "exteriorTab": "EXTERIOR",
        "360Tab": "VISTA 360°",
        "vista-360": "VISTA 360°",

        /* TECNOLOGÍA */
        "aprende": "Tecnología que te guía",
        "audio": "Audio Multimedia",
        "conduccion": "Comodidad y conveniencia",
        "safety": "Safety Sense 2.5",
        "servicios": "Servicios conectados",

        /* CONTACTO */
        "contactoTag": "CONTACTO",
        "contactoTitle": "Estamos para ayudarte",
        "contactoDescription": "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",
        "direccionTitle": "Dirección",
        "direccionDescription": "Centro Supérate David FEGRJ",
        "telefonoTitle": "Teléfono",
        "correoTitle": "Correo",
        "correoDescription": "Smart.Driver2027@outlook.com",

        /* FOOTER */
        "footerDescription": "Conduce informado, llega seguro",
        "horarioTitle": "Lunes a Viernes",
        "copy": "Copyright@SmartDriver"
    },

    en: {
        /* NAVBAR */
        "navinicio": "HOME",
        "navcatalogo": "CATALOG",
        "navrecursos": "RESOURCES",
        "navcontacto": "CONTACT",

        /* HERO */
        "titulo-sequoia": "SEQUOIA 2026",
        "msrp": "Starting MSRP: $65,025",
        "descripcion-sequoia": "FROM THE CITY TO THE ENTIRE COUNTRY",

        /* COLOR */
        "cambia-color": "< Change the color >",

        /* GALERÍA */
        "descripcion-sequoia2": "Naturally strong inside and out",

        /* TABS */
        "interiorTab": "INTERIOR",
        "exteriorTab": "EXTERIOR",
        "360Tab": "360° VIEW",
        "vista-360": "360° VIEW",

        /* TECNOLOGÍA */
        "aprende": "Technology that guides you",
        "audio": "Multimedia Audio",
        "conduccion": "Comfort and Convenience",
        "safety": "Safety Sense 2.5",
        "servicios": "Connected Services",

        /* CONTACTO */
        "contactoTag": "CONTACT",
        "contactoTitle": "We're here to help",
        "contactoDescription": "Do you have questions or want more information about our vehicles and services?",
        "direccionTitle": "Address",
        "direccionDescription": "Supérate David FEGRJ Center",
        "telefonoTitle": "Phone",
        "correoTitle": "Email",
        "correoDescription": "Smart.Driver2027@outlook.com",

        /* FOOTER */
        "footerDescription": "Drive informed, arrive safely",
        "horarioTitle": "Monday to Friday",
        "copy": "Copyright@SmartDriver"
    }
};

/* =========================================
   CAMBIAR IDIOMA
========================================= */

function changeLanguage(language) {

    // Fallback a "es" si el idioma no existe en translations (evita crash)
    const texts = translations[language] || translations.es;
    const resolvedLanguage = translations[language] ? language : "es";

    Object.keys(texts).forEach((id) => {

        const element = document.getElementById(id);

        if (!element) return;

        if (
            element.tagName === "INPUT" ||
            element.tagName === "TEXTAREA"
        ) {
            element.placeholder = texts[id];
        } else {
            element.textContent = texts[id];
        }

    });

    /* Guardar idioma */
    localStorage.setItem("language", resolvedLanguage);

    /* Cambiar idioma del documento */
    document.documentElement.lang = resolvedLanguage;

    /* Botón activo */
    const btnES = document.getElementById("idiomaBtnEs");
    const btnEN = document.getElementById("idiomaBtnEN");
    btnES?.classList.toggle("active", resolvedLanguage === "es");
    btnEN?.classList.toggle("active", resolvedLanguage === "en");
}

/* =========================================
   INICIALIZACIÓN
   (botones + carga del idioma guardado, todo
   dentro de DOMContentLoaded para asegurar que
   los elementos ya existan en el DOM)
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const btnES = document.getElementById("idiomaBtnEs");
    const btnEN = document.getElementById("idiomaBtnEN");

    btnES?.addEventListener("click", () => {
        changeLanguage("es");
    });

    btnEN?.addEventListener("click", () => {
        changeLanguage("en");
    });

    const savedLanguage =
        localStorage.getItem("language") || "es";

    changeLanguage(savedLanguage);

});
/* =========================================
   INICIALIZACIÓN
   (Botones + carga de idioma guardado, todo
   dentro de DOMContentLoaded para evitar que
   los elementos aún no existan al ejecutar
   el script)
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const btnES = document.getElementById("languageBtnES");
    const btnEN = document.getElementById("languageBtnEN");

    btnES?.addEventListener("click", () => {
        changeLanguage("es");
    });

    btnEN?.addEventListener("click", () => {
        changeLanguage("en");
    });

    const savedLanguage =
        localStorage.getItem("language") || "es";

    changeLanguage(savedLanguage);

});


//==========================
// TABS INTERIOR / EXTERIOR / 360
//==========================

const tabs = document.querySelectorAll(".tab");
const contenidos = document.querySelectorAll(".contenido");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(boton => {
            boton.classList.remove("active");
        });

        contenidos.forEach(panel => {
            panel.classList.remove("active");
        });

        tab.classList.add("active");

        const panel = document.getElementById(tab.dataset.tab);

        panel.classList.add("active");

        panel.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(20px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 350,
                easing: "ease"
            }
        );

    });

});

//==========================
// CAMBIO DE COLOR
//==========================

function changeColor(image, button){

    document.getElementById("carImage").src = image;

    document.querySelectorAll(".color").forEach(color => {

        color.classList.remove("active");

    });

    button.classList.add("active");

}
//==========================
// EFECTO HOVER
//==========================

const imagenes = document.querySelectorAll("img");

imagenes.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.05)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});

