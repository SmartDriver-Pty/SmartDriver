// SmartDriver — Recursos: Compra y Venta
// Efecto de entrada suave al hacer scroll

document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = document.querySelectorAll(
    '.resource-card, .info-panel, .closing-banner'
  );

  // Ocultar al cargar
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealTargets.forEach(el => observer.observe(el));
});


/* =========================================================
   SMARTDRIVER - TRADUCCIÓN ESPAÑOL / INGLÉS
   Página: Compra y Venta
========================================================= */

const traducciones = {

    /* =========================
       ESPAÑOL
    ========================= */
    es: {

        // HEADER
        inicioLink: "INICIO",
        catalogoLink: "CATÁLOGO",
        recursosLink: "RECURSOS",
        contactosLink: "CONTACTO",

        // HERO
        compraVentaTitle: "Compra y Venta",
        compraVentaDescription:
            "Toma decisiones inteligentes y realiza transacciones seguras.",

        // 01 - ANTES DE COMPRAR
        antesDeComprarTitle: "Antes de comprar",
        antesDeComprarItem1:
            "Revisar el estado general del vehículo.",
        antesDeComprarItem2:
            "Comprobar el kilometraje.",
        antesDeComprarItem3:
            "Verificar que los documentos estén en regla.",
        antesDeComprarItem4:
            "Investigar el historial del vehículo (reportes de accidentes, dueños anteriores, gravámenes).",
        antesDeComprarItem5:
            "Comparar precios con vehículos similares en el mercado.",

        // 02 - INSPECCIÓN
        inspeccionVehiculoTitle:
            "Inspección del Vehículo",
        inspeccionVehiculoItem1:
            "Revisar motor y transmisión.",
        inspeccionVehiculoItem2:
            "Verificar frenos y neumáticos.",
        inspeccionVehiculoItem3:
            "Comprobar luces y sistemas eléctricos.",
        inspeccionVehiculoItem4:
            "Inspeccionar carrocería y posibles daños.",
        inspeccionVehiculoItem5:
            "Realizar una prueba de manejo.",

        // 03 - DOCUMENTACIÓN
        documentacionTitle:
            "Documentación",
        documentacionItem1:
            "Verificar que el vendedor sea el propietario.",
        documentacionItem2:
            "Revisar los documentos del vehículo (tarjeta de circulación, seguro, revisión).",
        documentacionItem3:
            "Comprobar que no existan multas, gravámenes o inconvenientes legales.",
        documentacionItem4:
            "Confirmar que los datos del vehículo coincidan con sus documentos.",

        // 04 - AL VENDER
        alVenderVehiculoTitle:
            "Al vender un vehículo",
        alVenderVehiculoItem1:
            "Mantener el vehículo limpio y en buenas condiciones.",
        alVenderVehiculoItem2:
            "Tener todos los documentos listos.",
        alVenderVehiculoItem3:
            "Establecer un precio justo y acorde al mercado.",
        alVenderVehiculoItem4:
            "Realizar la transferencia correctamente en la ATTT.",

        // 05 - EVITA ESTAFAS
        evitaEstafasTitle:
            "Evita estafas",
        evitaEstafasItem1:
            "No entregar el vehículo sin completar correctamente el proceso de venta.",
        evitaEstafasItem2:
            "Desconfiar de ofertas demasiado buenas para ser verdad.",
        evitaEstafasItem3:
            "Comprobar siempre la identidad de la persona y la documentación.",

        // CONSEJO
        consejoSmartDriverTitle:
            "Consejo SmartDriver",
        consejoSmartDriverDescription:
            "Si algo no te da confianza, pregunta, verifica y compara.",
        masValePrevenirTitle:
            "Más vale prevenir que lamentar",

        // INFORMACIÓN IMPORTANTE
        informacionImportanteTitle:
            "Información importante (Panamá)",
        informacionImportanteDescription:
            "Realiza el traspaso en la ATTT y asegúrate de que el vehículo no tenga multas pendientes en el Municipio de Panamá.",

        // ATTT
        atttTitle:
            "ATTT",
        atttDescription:
            "Autoridad de Tránsito y Transporte Terrestre",

        // BANNER FINAL
        closingBannerTitle:
            "Compra y vende con confianza",
        closingBannerDescription:
            "Un buen proceso hoy te ahorra problemas mañana.",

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
        correoDescription:
            "Smart.Driver2027@outlook.com",

        // FOOTER
        footerDescription:
            "Conduce informado, llega seguro",

        horarioTitle:
            "Lunes a Viernes",

        copy:
            "Copyright@SmartDriver"
    },


    /* =========================
       INGLÉS
    ========================= */
    en: {

        // HEADER
        inicioLink: "HOME",
        catalogoLink: "CATALOG",
        recursosLink: "RESOURCES",
        contactosLink: "CONTACT",

        // HERO
        compraVentaTitle: "Buying and Selling",
        compraVentaDescription:
            "Make smart decisions and carry out safe transactions.",

        // 01 - BEFORE BUYING
        antesDeComprarTitle:
            "Before Buying",
        antesDeComprarItem1:
            "Check the vehicle's overall condition.",
        antesDeComprarItem2:
            "Check the mileage.",
        antesDeComprarItem3:
            "Verify that all documents are in order.",
        antesDeComprarItem4:
            "Research the vehicle's history (accident reports, previous owners, liens).",
        antesDeComprarItem5:
            "Compare prices with similar vehicles on the market.",

        // 02 - VEHICLE INSPECTION
        inspeccionVehiculoTitle:
            "Vehicle Inspection",
        inspeccionVehiculoItem1:
            "Check the engine and transmission.",
        inspeccionVehiculoItem2:
            "Check the brakes and tires.",
        inspeccionVehiculoItem3:
            "Check the lights and electrical systems.",
        inspeccionVehiculoItem4:
            "Inspect the bodywork and possible damage.",
        inspeccionVehiculoItem5:
            "Take a test drive.",

        // 03 - DOCUMENTATION
        documentacionTitle:
            "Documentation",
        documentacionItem1:
            "Verify that the seller is the owner.",
        documentacionItem2:
            "Review the vehicle documents (registration, insurance, inspection).",
        documentacionItem3:
            "Make sure there are no outstanding fines, liens, or legal issues.",
        documentacionItem4:
            "Confirm that the vehicle information matches its documents.",

        // 04 - SELLING A VEHICLE
        alVenderVehiculoTitle:
            "When Selling a Vehicle",
        alVenderVehiculoItem1:
            "Keep the vehicle clean and in good condition.",
        alVenderVehiculoItem2:
            "Have all documents ready.",
        alVenderVehiculoItem3:
            "Set a fair price according to the market.",
        alVenderVehiculoItem4:
            "Complete the ownership transfer correctly through the ATTT.",

        // 05 - AVOID SCAMS
        evitaEstafasTitle:
            "Avoid Scams",
        evitaEstafasItem1:
            "Do not hand over the vehicle without properly completing the sales process.",
        evitaEstafasItem2:
            "Be cautious of offers that seem too good to be true.",
        evitaEstafasItem3:
            "Always verify the person's identity and documentation.",

        // TIP
        consejoSmartDriverTitle:
            "SmartDriver Tip",
        consejoSmartDriverDescription:
            "If something doesn't feel right, ask questions, verify, and compare.",
        masValePrevenirTitle:
            "Better safe than sorry",

        // IMPORTANT INFORMATION
        informacionImportanteTitle:
            "Important Information (Panama)",
        informacionImportanteDescription:
            "Complete the ownership transfer through the ATTT and make sure the vehicle has no outstanding fines with the Municipality of Panama.",

        // ATTT
        atttTitle:
            "ATTT",
        atttDescription:
            "Land Transit and Transportation Authority",

        // FINAL BANNER
        closingBannerTitle:
            "Buy and Sell with Confidence",
        closingBannerDescription:
            "A good process today saves you problems tomorrow.",

        // CONTACT
        contactoTag:
            "CONTACT",
        contactoTitle:
            "We Are Here to Help",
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
        correoDescription:
            "Smart.Driver2027@outlook.com",

        // FOOTER
        footerDescription:
            "Drive informed, arrive safely",

        horarioTitle:
            "Monday to Friday",

        copy:
            "Copyright@SmartDriver"
    }
};


/* =========================================================
   FUNCIÓN PARA CAMBIAR EL IDIOMA
========================================================= */

function cambiarIdioma(idioma) {

    // Comprobar que exista el idioma
    if (!traducciones[idioma]) {
        console.error("Idioma no disponible:", idioma);
        return;
    }

    // Obtener las traducciones
    const textos = traducciones[idioma];

    // Recorrer todos los IDs
    Object.keys(textos).forEach(id => {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = textos[id];
        }

    });

    /* Cambiar atributo lang del HTML */
    document.documentElement.lang = idioma;

    /* Guardar idioma seleccionado */
    localStorage.setItem("idiomaSmartDriver", idioma);

    /* Marcar visualmente el botón seleccionado */
    actualizarBotonesIdioma(idioma);
}


/* =========================================================
   ACTUALIZAR BOTONES DE IDIOMA
========================================================= */

function actualizarBotonesIdioma(idioma) {

    const botonES = document.getElementById("idiomaBtnEs");
    const botonEN = document.getElementById("idiomaBtnEN");

    if (!botonES || !botonEN) return;

    botonES.classList.remove("idioma-activo");
    botonEN.classList.remove("idioma-activo");

    if (idioma === "es") {
        botonES.classList.add("idioma-activo");
    }

    if (idioma === "en") {
        botonEN.classList.add("idioma-activo");
    }
}


/* =========================================================
   EVENTOS DE LOS BOTONES
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const botonES = document.getElementById("idiomaBtnEs");
    const botonEN = document.getElementById("idiomaBtnEN");

    /* Botón español */
    if (botonES) {
        botonES.addEventListener("click", function () {
            cambiarIdioma("es");
        });
    }

    /* Botón inglés */
    if (botonEN) {
        botonEN.addEventListener("click", function () {
            cambiarIdioma("en");
        });
    }


    /* =====================================================
       RECUPERAR IDIOMA GUARDADO
    ===================================================== */

    const idiomaGuardado =
        localStorage.getItem("idiomaSmartDriver");

    if (idiomaGuardado === "en") {

        cambiarIdioma("en");

    } else {

        // Español por defecto
        cambiarIdioma("es");

    }

});