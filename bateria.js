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
        "titulo-principal": "Batería",
        "intro-texto": "La batería almacena energía eléctrica necesaria principalmente para poner en marcha el motor y alimentar determinados sistemas eléctricos del vehículo. Su estado forma parte de los aspectos relacionados con la condición del vehículo que pueden ser revisados.",

        // ¿QUÉ DEBES REVISAR?
        "estado-bateria": "Estado de la batería",
        "revisa-bateria": "Revisa que la batería no presente golpes, grietas, deformaciones o daños visibles.",
        "comprueba-sujecion": "Comprueba que esté correctamente sujeta.",
        "observa-corrosion": "Observa si existen signos de corrosión o deterioro en los terminales.",
        "solicita-revision": "Si notas daños o un funcionamiento anormal, solicita una revisión profesional.",

        "terminales-conexiones": "Terminales y conexiones",
        "manten-terminales": "Mantén los terminales limpios y libres de corrosión.",
        "comprueba-conexiones": "Comprueba que las conexiones estén firmes y correctamente instaladas.",
        "conexion-deficiente": "Una conexión deficiente puede afectar el funcionamiento del sistema eléctrico.",
        "observa-corrosion-excesiva": "Si observas corrosión excesiva o daños, es recomendable que un técnico revise el sistema.",

        "senales-problema": "Señales de posible problema",
        "dificultad-arrancar": "El motor presenta dificultad para arrancar.",
        "disminucion-intensidad": "Las luces presentan una disminución de intensidad.",
        "componentes-irregulares": "Algunos componentes eléctricos funcionan de manera irregular.",
        "sonido-debil": "Se escucha un sonido débil o repetitivo al intentar arrancar.",

        "vida-util": "Vida útil y recomendaciones",
        "duracion-bateria": "La duración de una batería depende del uso que recibe el vehículo y de sus condiciones de funcionamiento.",
        "periodo-reemplazo": "No existe un único período de reemplazo que sirva para todos los vehículos.",
        revisiones: "Realiza revisiones cuando notes cambios en el arranque o en el funcionamiento eléctrico.",
        especificaciones: "Sigue las especificaciones y recomendaciones indicadas por el fabricante del vehículo y de la batería.",

        // SEÑALES DE ALERTA
        "senales-alerta": "Señales de Alerta",
        "corrosion-terminales": "Terminales con mucha corrosión.",
        "luz-bateria": "Luz de batería encendida en el tablero.",
        "fallas-electricos": "Fallas frecuentes en sistemas eléctricos.",
        "bateria-danada": "Batería hinchada o con daños visibles.",

        // CONSEJO
        "consejo-smartdriver": "CONSEJO SMARTDRIVER",
        "no-esperes": "No esperes a que el vehículo deje de arrancar",
        "consejo-texto": "Si notas dificultades al arrancar, cambios en las luces o comportamientos eléctricos inusuales, haz revisar el vehículo antes de que el problema empeore.",

        // FUENTE OFICIAL
        "fuente-izquierda-title": "Batería y revisado vehicular",
        "fuente-izquierda-texto": "En Panamá, la condición de la batería forma parte de los aspectos de seguridad que pueden verificarse durante la revisión vehicular. La normativa también contempla el sistema eléctrico y electrónico del vehículo.",

        "fuente-derecha-title": "ATTT",
        "fuente-derecha-texto": "Autoridad de Tránsito y Transporte Terrestre",

        // BANNER FINAL
        "banner-title": "Batería en buen estado, arranque seguro",
        "banner-text": "Dedica unos minutos a revisarla. Tu seguridad y la de los demás depende de ello.",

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
        "titulo-principal": "Battery",
        "intro-texto": "The battery stores the electrical energy needed mainly to start the engine and power certain electrical systems in the vehicle. Its condition is one of the vehicle safety aspects that should be inspected.",

        // WHAT SHOULD YOU CHECK?
        "estado-bateria": "Battery Condition",
        "revisa-bateria": "Check that the battery has no cracks, dents, deformations, or visible damage.",
        "comprueba-sujecion": "Make sure it is securely fastened.",
        "observa-corrosion": "Look for signs of corrosion or deterioration on the terminals.",
        "solicita-revision": "If you notice damage or unusual operation, have it professionally inspected.",

        "terminales-conexiones": "Terminals and Connections",
        "manten-terminales": "Keep the battery terminals clean and free of corrosion.",
        "comprueba-conexiones": "Make sure all connections are tight and properly installed.",
        "conexion-deficiente": "A poor connection can affect the electrical system's performance.",
        "observa-corrosion-excesiva": "If you notice excessive corrosion or damage, have the system inspected by a technician.",

        "senales-problema": "Signs of a Possible Problem",
        "dificultad-arrancar": "The engine has difficulty starting.",
        "disminucion-intensidad": "The lights become dimmer than usual.",
        "componentes-irregulares": "Some electrical components work irregularly.",
        "sonido-debil": "You hear a weak or repeated clicking sound when starting the vehicle.",

        "vida-util": "Battery Life and Recommendations",
        "duracion-bateria": "Battery life depends on how the vehicle is used and its operating conditions.",
        "periodo-reemplazo": "There is no single replacement interval that applies to every vehicle.",
        revisiones: "Inspect the battery whenever you notice changes in starting or electrical performance.",
        especificaciones: "Follow the recommendations and specifications provided by the vehicle and battery manufacturer.",

        // WARNING SIGNS
        "senales-alerta": "Warning Signs",
        "corrosion-terminales": "Terminals with excessive corrosion.",
        "luz-bateria": "Battery warning light on the dashboard.",
        "fallas-electricos": "Frequent electrical system failures.",
        "bateria-danada": "Swollen battery or visible damage.",

        // SMARTDRIVER TIP
        "consejo-smartdriver": "SMARTDRIVER TIP",
        "no-esperes": "Don't wait until your vehicle won't start",
        "consejo-texto": "If you notice difficulty starting, dim lights, or unusual electrical behavior, have the vehicle inspected before the problem gets worse.",

        // OFFICIAL SOURCE
        "fuente-izquierda-title": "Battery and Vehicle Inspection",
        "fuente-izquierda-texto": "In Panama, the battery's condition is one of the safety aspects that may be checked during the vehicle inspection. The regulations also include the vehicle's electrical and electronic systems.",

        "fuente-derecha-title": "ATTT",
        "fuente-derecha-texto": "Land Transit and Transportation Authority",

        // FINAL BANNER
        "banner-title": "Healthy Battery, Safe Start",
        "banner-text": "Take a few minutes to inspect it. Your safety and the safety of others depend on it.",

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

        elemento.textContent = textos[id];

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