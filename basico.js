// ===============================
// BOTONES DE IDIOMA
// ===============================

const btnES = document.getElementById("idiomaBtnEs");
const btnEN = document.getElementById("idiomaBtnEN");

// ===============================
// TRADUCCIONES
// ===============================

const traducciones = {

    // ===========================
    // ESPAÑOL
    // ===========================
    es: {

        // NAVBAR
        navInicio: "INICIO",
        navCatalogo: "CATÁLOGO",
        navRecursos: "RECURSOS",
        navContacto: "CONTACTO",

        // HERO
        "titulo-basico": "Mantenimiento básico",
        "intro-texto":
            "El mantenimiento básico consiste en revisar periódicamente los principales componentes del vehículo para detectar problemas a tiempo, conservar su buen funcionamiento y contribuir a una conducción más segura.",

        // QUÉ DEBES TENER EN CUENTA
        "titulo-cuenta": "¿Qué debes tener en cuenta?",

        "revisiones-periodicas": "Revisiones periódicas",
        "revisiones-texto":
            "Realiza revisiones del vehículo de acuerdo con las recomendaciones del fabricante.",

        "consulta-manual": "Consulta el manual",
        "manual-texto":
            "El manual del vehículo indica los procedimientos y períodos de mantenimiento recomendados.",

        "señales-alerta": "Presta atención a señales de alerta",
        "señales-texto":
            "Ruidos extraños, vibraciones, fugas, luces de advertencia o cambios en el funcionamiento pueden indicar un problema.",

        "mantenimiento-condiciones": "Mantén vehículo en buenas condiciones",
        "mantenimiento-texto":
            "No ignores pequeñas fallas, ya que pueden convertirse en problemas mayores.",

        // CUÁNDO REVISAR
        "titulo-cuando": "¿Cuándo revisar tu vehículo?",

        "antes-conducir": "Antes de conducir",
        "antes-conducir-texto":
            "Realiza una revisión rápida de los elementos básicos para asegurarte de que tu vehículo esté en condiciones seguras.",

        periodicamente: "Periódicamente",
        "periodicamente-texto":
            "Realiza revisiones generales del vehículo de forma regular para detectar problemas a tiempo y evitar fallas mayores.",

        "según-fabricante": "Según el fabricante",
        "fabricante-texto":
            "Sigue los intervalos de mantenimiento recomendados en el manual del propietario de tu vehículo.",

        // IMPORTANTE
        importante: "Importante",
        "importante-texto":
            "El mantenimiento puede variar según la marca, modelo, año y uso del vehículo. Consulta siempre el manual del propietario y atiende cualquier señal de alerta.",

        // FUENTE OFICIAL
        "fuente-texto":
            "La información presentada se basa en lo establecido por la Autoridad del Tránsito y Transporte Terrestre (ATTT) sobre las condiciones de seguridad que deben cumplir los vehículos.",

        "reglamento-link":
            "Reglamento de la ATTT - Condiciones de seguridad de los vehículos",

        // CONTACTO
        contactoTag: "CONTACTO",
        contactoTitle: "Estamos para ayudarte",
        contactoDescription:
            "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

        direccionTitle: "Dirección",
        direccionDescription: "Centro Supérate David FEGRJ",

        telefonoTitle: "Teléfono",

        correoTitle: "Correo",
        correoDescription: "Smart.Driver2027@outlook.com",

        // FOOTER
        footerDescription: "Conduce informado, llega seguro",
        horarioTitle: "Lunes a Viernes",
        copy: "Copyright@SmartDriver"
    },

    // ===========================
    // INGLÉS
    // ===========================
    en: {

        // NAVBAR
        navInicio: "HOME",
        navCatalogo: "CATALOG",
        navRecursos: "RESOURCES",
        navContacto: "CONTACT",

        // HERO
        "titulo-basico": "Basic Maintenance",
        "intro-texto":
            "Basic maintenance consists of regularly checking the vehicle's main components to detect problems early, keep it running properly, and contribute to safer driving.",

        // WHAT SHOULD YOU KEEP IN MIND?
        "titulo-cuenta": "What Should You Keep in Mind?",

        "revisiones-periodicas": "Regular Inspections",
        "revisiones-texto":
            "Inspect your vehicle according to the manufacturer's recommendations.",

        "consulta-manual": "Check the Owner's Manual",
        "manual-texto":
            "The owner's manual provides the recommended maintenance procedures and service intervals.",

        "señales-alerta": "Pay Attention to Warning Signs",
        "señales-texto":
            "Unusual noises, vibrations, leaks, warning lights, or changes in vehicle performance may indicate a problem.",

        "mantenimiento-condiciones": "Keep Your Vehicle in Good Condition",
        "mantenimiento-texto":
            "Do not ignore small problems, as they can become major repairs.",

        // WHEN SHOULD YOU CHECK YOUR VEHICLE?
        "titulo-cuando": "When Should You Check Your Vehicle?",

        "antes-conducir": "Before Driving",
        "antes-conducir-texto":
            "Perform a quick inspection of the basic components to make sure your vehicle is safe to drive.",

        periodicamente: "Regularly",
        "periodicamente-texto":
            "Perform general vehicle inspections on a regular basis to detect problems early and prevent major failures.",

        "según-fabricante": "According to the Manufacturer",
        "fabricante-texto":
            "Follow the maintenance intervals recommended in your vehicle owner's manual.",

        // IMPORTANT
        importante: "Important",
        "importante-texto":
            "Maintenance may vary depending on the vehicle's brand, model, year, and usage. Always consult the owner's manual and pay attention to any warning signs.",

        // OFFICIAL SOURCE
        "fuente-texto":
            "The information presented is based on the safety requirements established by the Land Transit and Transportation Authority (ATTT) for vehicles.",

        "reglamento-link":
            "ATTT Regulations - Vehicle Safety Requirements",

        // CONTACT
        contactoTag: "CONTACT",
        contactoTitle: "We're Here to Help",
        contactoDescription:
            "Do you have questions or want more information about our vehicles and services?",

        direccionTitle: "Address",
        direccionDescription: "Supérate David FEGRJ Center",

        telefonoTitle: "Phone",

        correoTitle: "Email",
        correoDescription: "Smart.Driver2027@outlook.com",

        // FOOTER
        footerDescription: "Drive informed, arrive safely",
        horarioTitle: "Monday to Friday",
        copy: "Copyright@SmartDriver"
    }
};

// ===============================
// FUNCIÓN PARA CAMBIAR IDIOMA
// ===============================

function cambiarIdioma(idioma) {

    const textos = traducciones[idioma];

    if (!textos) return;

    Object.keys(textos).forEach(id => {

        const elemento = document.getElementById(id);

        if (!elemento) return;

        // ENLACE DEL REGLAMENTO CON ÍCONO
        if (id === "reglamento-link") {
            elemento.innerHTML = `${textos[id]} <i class="fa-solid fa-arrow-up-right-from-square"></i>`;
        } else {
            elemento.textContent = textos[id];
        }

    });

    // GUARDAR IDIOMA
    localStorage.setItem("idioma", idioma);

    // CAMBIAR LANG DEL HTML
    document.documentElement.lang = idioma;
}

// ===============================
// BOTÓN ESPAÑOL
// ===============================

if (btnES) {
    btnES.addEventListener("click", () => {
        cambiarIdioma("es");
    });
}

// ===============================
// BOTÓN INGLÉS
// ===============================

if (btnEN) {
    btnEN.addEventListener("click", () => {
        cambiarIdioma("en");
    });
}

// ===============================
// CARGAR IDIOMA GUARDADO
// ===============================

const idiomaGuardado = localStorage.getItem("idioma") || "es";
cambiarIdioma(idiomaGuardado);