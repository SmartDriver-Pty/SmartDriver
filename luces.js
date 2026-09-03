// ============================================================
// luces.js
// Traducción ES / EN + botones de idioma + guardado en localStorage
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

    // ------------------------------------------------------
    // 1. DICCIONARIO DE TRADUCCIONES
    // ------------------------------------------------------
    const translations = {
        es: {
            // NAV
            navInicio: "INICIO",
            navCatalogo: "CATÁLOGO",
            navRecursos: "RECURSOS",
            navContacto: "CONTACTO",

            // Hero
            linkvolver: "Volver",
            tituloPrincipal: "Luces",
            introText: "Las luces permiten ver y ser visto, especialmente durante la noche, con lluvia o en condiciones de poca visibilidad. Mantenerlas en buen estado ayuda a mejorar la seguridad durante la conducción.",

            // ¿Qué debes revisar?
            tituloRevisar: "¿Qué debes revisar?",

            lucesDelanterasTitle: "Luces delanteras",
            lucesDelanterasLi1: "Comprueba que las luces altas y bajas funcionen correctamente.",
            lucesDelanterasLi2: "Verifica que iluminen adecuadamente la vía.",
            lucesDelanterasLi3: "Mantén los faros limpios para favorecer la visibilidad.",
            lucesDelanterasLi4: "Revisa que no haya bombillos dañados.",

            lucesTraserasTitle: "Luces traseras",
            lucesTraserasLi1: "Revisa las luces de posición y freno.",
            lucesTraserasLi2: "Comprueba que las luces de retroceso funcionen.",
            lucesTraserasLi3: "Verifica que no haya bombillos dañados.",
            lucesTraserasLi4: "Asegúrate de que las luces traseras sean visibles y estén en buen estado.",

            direccionalesTitle: "Direccionales y emergencia",
            direccionalesLi1: "Comprueba que las direccionales funcionen en ambos lados.",
            direccionalesLi2: "Revisa las luces intermitentes de emergencia.",
            direccionalesLi3: "Asegúrate de que las direccionales parpadeen correctamente.",

            estadoFarosTitle: "Estado de los faros",
            estadoFarosLi1: "Busca grietas, daños o humedad dentro del faro.",
            estadoFarosLi2: "Limpia la superficie si está opaca o sucia.",
            estadoFarosLi3: "Comprueba que el faro esté correctamente instalado.",
            estadoFarosLi4: "Si una luz falla repetidamente, haz revisar el sistema eléctrico.",

            // Beneficios
            lucesBajasDescription: "Usa las luces bajas al conducir de noche o cuando las condiciones de visibilidad lo requieran.",
            lucesTraserasDescription: "Las luces traseras permiten que otros conductores identifiquen tu vehículo y anticipen tus maniobras.",
            direccionalesDescription: "Usa las direccionales para avisar con anticipación tus movimientos.",
            farosDescription: "Faros en buen estado mejoran la visibilidad y ayudan a que otros conductores te vean.",

            // Señales de alerta
            senalAlertaTitle: "Señales de alerta",
            unaLuzNoEnciendeDescription: "Una luz no enciende",
            unFaroEstaDemasiadoOpacoDescription: "Un faro está demasiado opaco",
            entraAguaOHumedadEnElFaroDescription: "Entra agua o humedad en el faro",
            unaDireccionalFuncionaDeManeraIrregularDescription: "Una direccional funciona de manera irregular",

            // Consejo SmartDriver
            consejoTitle: "CONSEJO SMARTDRIVER",
            revisaLucesTitle: "Revisa las luces con frecuencia",
            revisaLucesDescription: "Una luz que no funciona correctamente puede reducir tu visibilidad y hacer que otros conductores no puedan verte o anticipar tus movimientos.",

            // Fuente oficial
            lucesYRevisadoVehicularTitle: "Luces y revisado vehicular",
            lucesYRevisadoVehicularDescription: "En Panamá, las luces forman parte de las condiciones de seguridad que se verifican durante el revisado vehicular. La ATTT indica que las luces direccionales, de retroceso, matrícula, intermitentes y frenos deben encontrarse en perfecto funcionamiento.",
            atttTitle: "ATTT",
            atttDescription: "Autoridad de Transito y Transporte Terrestre",

            // Banner final
            bannerTitle: "Luces en buen estado, viajes más seguros",
            bannerDescription: "Dedica unos minutos a revisarlas. Tu seguridad y la de los demás depende de ello.",

            // Contacto
            contactoTag: "CONTACTO",
            contactoTitle: "Estamos para ayudarte",
            contactoDescription: "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",
            direccionTitle: "Dirección",
            direccionDescription: "Centro Supérate David FEGRJ",
            telefonoTitle: "Teléfono",
            correoTitle: "Correo",
            correoDescription: "Smart.Driver2027@outlook.com",

            // Footer
            footerDescription: "Conduce informado, llega seguro",
            horarioTitle: "Lunes a Viernes",
            copy: "Copyright@SmartDriver"
        },

        en: {
            // NAV
            navInicio: "HOME",
            navCatalogo: "CATALOG",
            navRecursos: "RESOURCES",
            navContacto: "CONTACT",

            // Hero
            linkvolver: "Back",
            tituloPrincipal: "Lights",
            introText: "Lights allow you to see and be seen, especially at night, in rain, or in low-visibility conditions. Keeping them in good condition helps improve driving safety.",

            // What should you check?
            tituloRevisar: "What should you check?",

            lucesDelanterasTitle: "Headlights",
            lucesDelanterasLi1: "Check that the high and low beams work correctly.",
            lucesDelanterasLi2: "Verify that they properly illuminate the road.",
            lucesDelanterasLi3: "Keep the headlights clean to improve visibility.",
            lucesDelanterasLi4: "Check that there are no damaged bulbs.",

            lucesTraserasTitle: "Taillights",
            lucesTraserasLi1: "Check the position and brake lights.",
            lucesTraserasLi2: "Verify that the reverse lights work.",
            lucesTraserasLi3: "Check that there are no damaged bulbs.",
            lucesTraserasLi4: "Make sure the taillights are visible and in good condition.",

            direccionalesTitle: "Turn Signals and Hazards",
            direccionalesLi1: "Check that the turn signals work on both sides.",
            direccionalesLi2: "Check the hazard warning lights.",
            direccionalesLi3: "Make sure the turn signals blink correctly.",

            estadoFarosTitle: "Headlight Condition",
            estadoFarosLi1: "Look for cracks, damage, or moisture inside the headlight.",
            estadoFarosLi2: "Clean the surface if it's foggy or dirty.",
            estadoFarosLi3: "Check that the headlight is properly installed.",
            estadoFarosLi4: "If a light fails repeatedly, have the electrical system checked.",

            // Benefits
            lucesBajasDescription: "Use low beams when driving at night or when visibility conditions require it.",
            lucesTraserasDescription: "Taillights allow other drivers to identify your vehicle and anticipate your maneuvers.",
            direccionalesDescription: "Use turn signals to give advance notice of your movements.",
            farosDescription: "Headlights in good condition improve visibility and help other drivers see you.",

            // Warning signs
            senalAlertaTitle: "Warning Signs",
            unaLuzNoEnciendeDescription: "A light doesn't turn on",
            unFaroEstaDemasiadoOpacoDescription: "A headlight is too dim",
            entraAguaOHumedadEnElFaroDescription: "Water or moisture gets into the headlight",
            unaDireccionalFuncionaDeManeraIrregularDescription: "A turn signal works irregularly",

            // SmartDriver tip
            consejoTitle: "SMARTDRIVER TIP",
            revisaLucesTitle: "Check your lights frequently",
            revisaLucesDescription: "A malfunctioning light can reduce your visibility and prevent other drivers from seeing you or anticipating your movements.",

            // Official source
            lucesYRevisadoVehicularTitle: "Lights and Vehicle Inspection",
            lucesYRevisadoVehicularDescription: "In Panama, lights are part of the safety conditions checked during the vehicle inspection. The ATTT states that turn signal, reverse, license plate, hazard, and brake lights must be in perfect working order.",
            atttTitle: "ATTT",
            atttDescription: "Land Transit and Transportation Authority",

            // Final banner
            bannerTitle: "Lights in good condition, safer travels",
            bannerDescription: "Take a few minutes to check them. Your safety and others' depends on it.",

            // Contact
            contactoTag: "CONTACT",
            contactoTitle: "We're here to help you",
            contactoDescription: "Do you have questions or want more information about our vehicles and services?",
            direccionTitle: "Address",
            direccionDescription: "Centro Supérate David FEGRJ",
            telefonoTitle: "Phone",
            correoTitle: "Email",
            correoDescription: "Smart.Driver2027@outlook.com",

            // Footer
            footerDescription: "Drive informed, arrive safely",
            horarioTitle: "Monday to Friday",
            copy: "Copyright@SmartDriver"
        }
    };

    // IDs cuyo elemento contiene un ícono (<i>) antes del texto.
    // Se actualizan preservando el ícono original.
    const withIconIds = ['linkvolver'];

    const STORAGE_KEY = 'smartdriver_idioma';

    // ------------------------------------------------------
    // 2. FUNCIÓN PRINCIPAL DE TRADUCCIÓN
    // ------------------------------------------------------
    function setLanguage(lang) {
        const dict = translations[lang];
        if (!dict) return;

        Object.keys(dict).forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            if (withIconIds.includes(id)) {
                // Preserva el ícono <i> y solo cambia el texto
                const icon = el.querySelector('i');
                if (icon) {
                    el.innerHTML = icon.outerHTML + ' ' + dict[id];
                } else {
                    el.textContent = dict[id];
                }
            } else {
                el.textContent = dict[id];
            }
        });

        // Actualiza el atributo lang del documento
        document.documentElement.lang = lang;

        // Resalta el botón de idioma activo
        const btnEs = document.getElementById('idiomaBtnEs');
        const btnEn = document.getElementById('idiomaBtnEN');
        if (btnEs && btnEn) {
            btnEs.classList.toggle('idioma-activo', lang === 'es');
            btnEn.classList.toggle('idioma-activo', lang === 'en');
        }

        // Guarda la preferencia del usuario (compartida entre páginas)
        localStorage.setItem(STORAGE_KEY, lang);
    }

    // ------------------------------------------------------
    // 3. BOTONES DE IDIOMA
    // ------------------------------------------------------
    const idiomaBtnEs = document.getElementById('idiomaBtnEs');
    const idiomaBtnEN = document.getElementById('idiomaBtnEN');

    if (idiomaBtnEs) {
        idiomaBtnEs.addEventListener('click', () => setLanguage('es'));
    }
    if (idiomaBtnEN) {
        idiomaBtnEN.addEventListener('click', () => setLanguage('en'));
    }

    // ------------------------------------------------------
    // 4. CARGA DEL IDIOMA GUARDADO (o español por defecto)
    // ------------------------------------------------------
    const idiomaGuardado = localStorage.getItem(STORAGE_KEY) || 'es';
    setLanguage(idiomaGuardado);

});