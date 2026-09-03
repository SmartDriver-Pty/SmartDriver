// ============================================================
// leyes y normativas.js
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

            //baner
            titulo: "Leyes y Normativas",
            intro: "Conoce las reglas, conduce con responsabilidad.",

            // 01 - Documentos obligatorios
            documentosTitle: "Documentos obligatorios",
            licenciaLi: "Licencia de conducir vigente.",
            vehiculoLi: "Documentos del vehículo (tarjeta de circulación y placas vigentes).",
            seguroLi: "Seguro obligatorio con póliza vigente.",
            revisadoLi: "Revisado vehicular cuando corresponda.",
            importanteTitle: "Importante",
            importanteDescription: "Lleva siempre tus documentos contigo y en buen estado.",

            // 02 - Normas de circulación
            normasTitle: "Normas de circulación",
            velocidadLi: "Respeta los límites de velocidad.",
            senalesLi: "Respeta las señales y semáforos.",
            carrilesLi: "Usa correctamente los carriles. Señaliza antes de girar o cambiar de carril.",
            prioridadLi: "Respeta las normas de prioridad.",

            // 03 - Seguridad vial
            seguridadTitle: "Seguridad vial",
            cinturonLi: "Uso obligatorio de cinturón.",
            retencionLi: "Usa sistemas de retención infantil adecuados.",
            alcoholLi: "No conduzcas bajo los efectos del alcohol.",
            movilLi: "No utilices dispositivos móviles mientras conduces.",
            recuerdaTitle: "Recuerda",
            recuerdaDescription: "Pequeñas decisiones responsables pueden prevenir grandes consecuencias.",

            // 04 - Infracciones y multas
            infraccionesTitle: "Infracciones y multas",
            excesoVelocidadLi: "Exceso de velocidad.",
            estacionamientoLi: "Estacionamiento indebido. No portar documentos requeridos.",
            otrasInfraccionesLi: "Otras infracciones contempladas por el reglamento.",
            tenCuentaTitle: "Ten en Cuenta",
            tenCuentaDescription: "Las multas varían según la falta cometida. Conocer las reglas te ayuda a evitarlas.",

            // 05 - Pasos
            pasosTitle: "¿Qué hacer ante una infracción?",
            conoceMotivoTitle: "Conoce el motivo de la infracción",
            conoceMotivoDescription: "Pide al inspector la explicación de la falta.",
            revisaInformacionTitle: "Revisa la información de la boleta",
            revisaInformacionDescription: "Verifica datos del vehículo, fecha, lugar y valor de la multa.",
            consultaMultasTitle: "Consulta tus multas",
            consultaMultasDescription: "Puedes hacerlo en los canales oficiales de la ATTT o del Municipio.",
            realizaPagoTitle: "Realiza el pago o el trámite",
            realizaPagoDescription: "Cancela la multa dentro del plazo establecido para evitar recargos.",

            // Fuentes oficiales
            autoridadDescription: "Autoridad de Tránsito y Transporte Terrestre",
            informacionDescription: "Información, trámites y servicios.",
            reglamentoTitle: "Reglamento de Tránsito",
            reglamentoDescription: "Consulta el Reglamento de Tránsito vigente en el sitio oficial de la ATTT.",

            // Banner final
            bannerTitle: "Conduce con Responsabilidad",
            bannerDescription: "Respeta las leyes, cuida tu vida y la de los demás.",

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
            
            titulo: "Laws and Regulations",
            intro: "Know the rules, drive responsibly.",

            // 01 - Mandatory documents
            documentosTitle: "Mandatory Documents",
            licenciaLi: "Valid driver's license.",
            vehiculoLi: "Vehicle documents (valid registration card and license plates).",
            seguroLi: "Mandatory insurance with a valid policy.",
            revisadoLi: "Vehicle inspection when required.",
            importanteTitle: "Important",
            importanteDescription: "Always carry your documents with you and keep them in good condition.",

            // 02 - Traffic rules
            normasTitle: "Traffic Rules",
            velocidadLi: "Respect speed limits.",
            senalesLi: "Obey signs and traffic lights.",
            carrilesLi: "Use lanes correctly. Signal before turning or changing lanes.",
            prioridadLi: "Follow right-of-way rules.",

            // 03 - Road safety
            seguridadTitle: "Road Safety",
            cinturonLi: "Seatbelt use is mandatory.",
            retencionLi: "Use appropriate child restraint systems.",
            alcoholLi: "Do not drive under the influence of alcohol.",
            movilLi: "Do not use mobile devices while driving.",
            recuerdaTitle: "Remember",
            recuerdaDescription: "Small responsible decisions can prevent major consequences.",

            // 04 - Violations and fines
            infraccionesTitle: "Violations and Fines",
            excesoVelocidadLi: "Speeding.",
            estacionamientoLi: "Improper parking. Not carrying required documents.",
            otrasInfraccionesLi: "Other violations covered by the regulations.",
            tenCuentaTitle: "Keep in Mind",
            tenCuentaDescription: "Fines vary depending on the offense. Knowing the rules helps you avoid them.",

            // 05 - Steps
            pasosTitle: "What to do if you get a ticket?",
            conoceMotivoTitle: "Know the reason for the violation",
            conoceMotivoDescription: "Ask the inspector to explain the violation.",
            revisaInformacionTitle: "Check the ticket information",
            revisaInformacionDescription: "Verify the vehicle details, date, location, and fine amount.",
            consultaMultasTitle: "Check your fines",
            consultaMultasDescription: "You can do this through the official ATTT or Municipality channels.",
            realizaPagoTitle: "Make the payment or complete the process",
            realizaPagoDescription: "Pay the fine within the established deadline to avoid surcharges.",

            // Official sources
            autoridadDescription: "Land Transit and Transportation Authority",
            informacionDescription: "Information, procedures, and services.",
            reglamentoTitle: "Traffic Regulations",
            reglamentoDescription: "Check the current Traffic Regulations on the official ATTT website.",

            // Final banner
            bannerTitle: "Drive Responsibly",
            bannerDescription: "Respect the law, protect your life and the lives of others.",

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
        'licenciaLi', 'vehiculoLi', 'seguroLi', 'revisadoLi',
        'velocidadLi', 'senalesLi', 'carrilesLi', 'prioridadLi',
        'cinturonLi', 'retencionLi', 'alcoholLi', 'movilLi',
        'excesoVelocidadLi', 'estacionamientoLi', 'otrasInfraccionesLi'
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

        // Guarda la preferencia del usuario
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