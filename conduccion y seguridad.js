// ============================================================
// conduccion.js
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
            tituloConduccion: "Conducción y Seguridad",
            introConduccion: "Buenos hábitos al volante protegen tu vida y la de los demás.",

            // 01 - Antes de conducir
            antesConduccion: "Antes de conducir",
            ajusteAsiento: "Ajusta el asiento, los espejos y el reposacabezas.",
            usoCinturon: "Usa siempre el cinturón de seguridad.",
            verificacionLuces: "Verifica luces, frenos, neumáticos y niveles.",
            combustibleSuficiente: "Asegúrate de tener combustible suficiente.",
            noConducirIntoxicaado: "No conduzcas si estás cansado o bajo efectos del alcohol o drogas.",

            // 02 - Conducción segura
            conduccionSegura: "Conducción segura",
            respetaLimitesVelocidad: "Respeta los límites de velocidad.",
            mantenDistanciaSegura: "Mantén una distancia segura.",
            usaDireccionales: "Usa las direccionales para cambiar de carril o girar.",
            respetaSenalesTransito: "Respeta las señales de tránsito y los semáforos.",
            evitaManiobrasBruscas: "Evita maniobras bruscas.",

            // 03 - Distracciones al volante
            distraccionesVolante: "Distracciones al volante",
            noUsarCelular: "No uses el celular mientras conduces.",
            evitarComerMaquillarte: "Evita comer, maquillarte o realizar acciones que te distraigan.",
            mantenerAtencion: "Mantén la atención en la carretera y en las condiciones del tránsito.",
            configurarGPS: "Configura el GPS antes de iniciar la marcha.",

            // 04 - Situaciones de riesgo
            situacionesRiesgo: "Situaciones de riesgo",
            reduceVelocidadLluvia: "Reduce la velocidad en lluvia y mantén mayor distancia.",
            tenPrecaucionNoche: "Ten más precaución al conducir de noche o con poca visibilidad.",
            anticipaMovimientos: "Anticipa los movimientos de otros conductores y peatones.",
            manejaEmergencia: "Si ocurre una emergencia, mantén la calma, activa las luces intermitentes y orillate de forma segura.",

            // 05 - Seguridad para todos
            seguridadTodos: "Seguridad para todos",
            usaCinturonSeguridad: "Usa siempre el cinturón de seguridad, en todos los asientos.",
            usaSillasInfantiles: "Usa sillas infantiles adecuadas para niños según su edad y peso.",
            respetaPeatones: "Respeta a peatones, ciclistas y motociclistas.",
            nuncaConduzcasAlcohol: "Nunca conduzcas bajo los efectos del alcohol o sustancias.",

            // Información importante
            informacionImportante: "Información importante (Panamá)",
            informacionImportanteDescription: "Cumple siempre con las normas del Reglamento de Tránsito Vehicular de Panamá para evitar multas y, sobre todo, proteger tu vida y la de los demás.",
            atttNombre: "ATTT",
            atttDescription: "Autoridad de Tránsito y Transporte Terrestre",

            // Banner final
            bannerTitle: "Conducción con responsabilidad",
            bannerDescription: "Tu decisión hoy, puede salvar vidas mañana.",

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
            tituloConduccion: "Driving and Safety",
            introConduccion: "Good driving habits protect your life and the lives of others.",

            // 01 - Before driving
            antesConduccion: "Before Driving",
            ajusteAsiento: "Adjust the seat, mirrors, and headrest.",
            usoCinturon: "Always wear your seatbelt.",
            verificacionLuces: "Check the lights, brakes, tires, and fluid levels.",
            combustibleSuficiente: "Make sure you have enough fuel.",
            noConducirIntoxicaado: "Don't drive if you're tired or under the influence of alcohol or drugs.",

            // 02 - Safe driving
            conduccionSegura: "Safe Driving",
            respetaLimitesVelocidad: "Respect speed limits.",
            mantenDistanciaSegura: "Keep a safe following distance.",
            usaDireccionales: "Use turn signals to change lanes or turn.",
            respetaSenalesTransito: "Obey traffic signs and traffic lights.",
            evitaManiobrasBruscas: "Avoid sudden maneuvers.",

            // 03 - Distractions while driving
            distraccionesVolante: "Distractions Behind the Wheel",
            noUsarCelular: "Don't use your phone while driving.",
            evitarComerMaquillarte: "Avoid eating, applying makeup, or doing anything that distracts you.",
            mantenerAtencion: "Keep your attention on the road and traffic conditions.",
            configurarGPS: "Set up your GPS before you start driving.",

            // 04 - Risk situations
            situacionesRiesgo: "Risk Situations",
            reduceVelocidadLluvia: "Reduce your speed in the rain and keep a greater distance.",
            tenPrecaucionNoche: "Be extra careful when driving at night or in low visibility.",
            anticipaMovimientos: "Anticipate the movements of other drivers and pedestrians.",
            manejaEmergencia: "In an emergency, stay calm, turn on your hazard lights, and pull over safely.",

            // 05 - Safety for everyone
            seguridadTodos: "Safety for Everyone",
            usaCinturonSeguridad: "Always wear a seatbelt, in every seat.",
            usaSillasInfantiles: "Use child seats appropriate for the child's age and weight.",
            respetaPeatones: "Respect pedestrians, cyclists, and motorcyclists.",
            nuncaConduzcasAlcohol: "Never drive under the influence of alcohol or other substances.",

            // Important information
            informacionImportante: "Important Information (Panama)",
            informacionImportanteDescription: "Always comply with Panama's Vehicle Traffic Regulations to avoid fines and, above all, to protect your life and the lives of others.",
            atttNombre: "ATTT",
            atttDescription: "Land Transit and Transportation Authority",

            // Final banner
            bannerTitle: "Drive Responsibly",
            bannerDescription: "Your decision today can save lives tomorrow.",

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

    // IDs de <li> que contienen un ícono (<i>) antes del texto.
    // Se actualizan preservando el ícono original.
    const liWithIconIds = [
        'ajusteAsiento', 'usoCinturon', 'verificacionLuces', 'combustibleSuficiente', 'noConducirIntoxicaado',
        'respetaLimitesVelocidad', 'mantenDistanciaSegura', 'usaDireccionales', 'respetaSenalesTransito', 'evitaManiobrasBruscas',
        'noUsarCelular', 'evitarComerMaquillarte', 'mantenerAtencion', 'configurarGPS',
        'reduceVelocidadLluvia', 'tenPrecaucionNoche', 'anticipaMovimientos', 'manejaEmergencia',
        'usaCinturonSeguridad', 'usaSillasInfantiles', 'respetaPeatones', 'nuncaConduzcasAlcohol'
    ];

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

            if (liWithIconIds.includes(id)) {
                // Preserva el ícono <i> dentro del <li> y solo cambia el texto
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