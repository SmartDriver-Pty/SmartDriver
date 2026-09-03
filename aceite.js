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
        aceite: "Aceite del Motor",
        descrip: "El aceite lubrica las piezas internas del motor, reduce la fricción, ayuda a limpiar y mantiene una temperatura adecuada.",

        // IMPORTANCIA
        "por-que-es-importante": "¿Por qué es importante?",
        reduce: "Reduce la fricción",
        proteccion: "Protege las piezas del motor y evita el desgaste prematuro.",
        limpieza: "Limpia el motor",
        arrastra: "Arrastra impurezas y evita la acumulación de residuos.",
        prolonga: "Prolonga la vida del motor",
        evitan: "Un buen aceite y un cambio a tiempo evitan daños costosos.",

        // QUÉ DEBES REVISAR
        "que-debes-revisar": "¿Qué debes revisar?",

        "nivel-aceite": "Nivel de aceite",
        verifica: "Verifica con el vehículo apagado y en una superficie plana.",
        varilla: "Usa la varilla medidora: el nivel debe estar entre las marcas mínima y máxima.",

        "estado-aceite": "Estado del aceite",
        "verifica-estado": "Verifica el nivel y el estado del aceite.",
        particulas: "Si presenta partículas, contaminación o una apariencia anormal, solicita una revisión.",
        intervalo: "Sigue el intervalo de cambio indicado por el fabricante.",

        fugas: "Fugas",
        "revisa-fugas": "Revisa si hay manchas de aceite debajo del vehículo.",
        "daños-fugas": "Las fugas pueden causar daños graves en el motor.",

        "tipo-aceite": "Tipo de aceite",
        viscosidad: "Usa la viscosidad y especificación recomendada por el fabricante.",
        manual: "Consultar el manual del vehículo.",

        // CUÁNDO REVISAR
        "cuando-revisar": "¿Cuándo revisar tu vehículo?",
        "cada-cuanto": "¿Cada cuánto cambiarlo?",
        "intervalo-aceite": "No existe un intervalo universal. Depende del vehículo, del tipo de aceite y de las condiciones de uso.",
        "recomendacion-manual": "LO MÁS SEGURO ES SEGUIR LAS RECOMENDACIONES DEL MANUAL DEL FABRICANTE.",

        // ALERTAS
        "senal-alerta": "Señales de alerta",
        "luz-aceite": "Luz de aceite encendida en el tablero.",
        "ruidos-motor": "Ruidos anormales del motor.",
        "manchas-aceite": "Manchas o fugas de aceite debajo del vehículo.",

        // CONSEJO
        "consejo-smartdriver": "CONSEJO SMARTDRIVER",
        "consejo-texto": "No esperes a que aparezca una falla para revisar el aceite. Una revisión periódica puede ayudar a detectar problemas antes de que se conviertan en reparaciones costosas.",

        // REGLAMENTO
        "reglamento-descripcion": "Reglamento de la ATTT - Condiciones de seguridad de los vehículos.",

        // BANNER FINAL
        "banner-titulo": "Aceite en buen estado, motor protegido.",
        "banner-descripcion": "Cuida tu vehículo, cuida tu seguridad.",

        // CONTACTO
        contactoTag: "CONTACTO",
        contactoTitle: "Estamos para ayudarte",
        contactoDescription: "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",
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
        aceite: "Engine Oil",
        descrip: "Engine oil lubricates the engine's internal parts, reduces friction, helps keep the engine clean, and maintains the proper operating temperature.",

        // IMPORTANCE
        "por-que-es-importante": "Why is it Important?",
        reduce: "Reduces Friction",
        proteccion: "Protects engine parts and prevents premature wear.",
        limpieza: "Cleans the Engine",
        arrastra: "Removes impurities and prevents residue buildup.",
        prolonga: "Extends Engine Life",
        evitan: "Using the right oil and changing it on time helps prevent costly damage.",

        // WHAT SHOULD YOU CHECK?
        "que-debes-revisar": "What Should You Check?",

        "nivel-aceite": "Oil Level",
        verifica: "Check the oil with the engine off and the vehicle parked on a flat surface.",
        varilla: "Use the dipstick. The oil level should be between the minimum and maximum marks.",

        "estado-aceite": "Oil Condition",
        "verifica-estado": "Check both the oil level and its condition.",
        particulas: "If it contains particles, contamination, or has an unusual appearance, have it inspected.",
        intervalo: "Follow the oil change interval recommended by the manufacturer.",

        fugas: "Leaks",
        "revisa-fugas": "Check for oil spots underneath the vehicle.",
        "daños-fugas": "Oil leaks can cause serious engine damage.",

        "tipo-aceite": "Type of Oil",
        viscosidad: "Use the viscosity and specification recommended by the manufacturer.",
        manual: "Check the vehicle owner's manual.",

        // WHEN SHOULD YOU CHECK YOUR VEHICLE?
        "cuando-revisar": "When Should You Check Your Vehicle?",
        "cada-cuanto": "How Often Should You Change It?",
        "intervalo-aceite": "There is no universal interval. It depends on the vehicle, the type of oil, and the driving conditions.",
        "recomendacion-manual": "THE SAFEST CHOICE IS TO FOLLOW THE RECOMMENDATIONS IN THE MANUFACTURER'S OWNER'S MANUAL.",

        // WARNING SIGNS
        "senal-alerta": "Warning Signs",
        "luz-aceite": "Oil warning light on the dashboard.",
        "ruidos-motor": "Unusual engine noises.",
        "manchas-aceite": "Oil spots or leaks underneath the vehicle.",

        // SMARTDRIVER TIP
        "consejo-smartdriver": "SMARTDRIVER TIP",
        "consejo-texto": "Don't wait for a problem to appear before checking your engine oil. Regular inspections can help detect issues before they become expensive repairs.",

        // REGULATION
        "reglamento-descripcion": "ATTT Regulations – Vehicle Safety Requirements.",

        // FINAL BANNER
        "banner-titulo": "Good Oil, Protected Engine.",
        "banner-descripcion": "Take care of your vehicle, take care of your safety.",

        // CONTACT
        contactoTag: "CONTACT",
        contactoTitle: "We're Here to Help",
        contactoDescription: "Do you have questions or want more information about our vehicles and services?",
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

        // ELEMENTOS NORMALES
        elemento.textContent = textos[id];
    });

    // ===============================
    // GUARDAR IDIOMA
    // ===============================

    localStorage.setItem("idioma", idioma);

    // ===============================
    // CAMBIAR LANG DEL HTML
    // ===============================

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