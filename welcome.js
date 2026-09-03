const slides = [
{
    carro: "img/Sportage.png",
    fondo: "img/Paisajeinicio.jpg",
    modelo: {
        es: "KIA SPORTAGE",
        en: "KIA SPORTAGE"
    },
    descripcion: {
        es: "Un SUV moderno, elegante y cómodo para viajes dentro y fuera de la ciudad.",
        en: "A modern, elegant and comfortable SUV for trips in and out of the city."
    }
},
{
    carro: "img/Nissan Z.png",
    fondo: "img/Paisajeinicio.jpg",
    modelo: {
        es: "Nissan Z",
        en: "Nissan Z"
    },
    descripcion: {
        es: "El Nissan Z es un deportivo con un diseño clásico y un potente motor V6 biturbo. Destaca por su gran rendimiento y una experiencia de conducción emocionante.",
        en: "The Nissan Z is a sports car with a classic design and a powerful twin-turbo V6 engine. It stands out for its high performance and exhilarating driving experience."
    }
},
{
    carro: "img/Jetour.png",
    fondo: "img/Paisajeinicio.jpg",
    modelo: {
        es: "JETOUR G700",
        en: "JETOUR G700"
    },
    descripcion: {
        es: "El Jetour G700 es un SUV híbrido enchufable de gran tamaño diseñado para ofrecer lujo, tecnología y excelente desempeño.",
        en: "The Jetour G700 is a large plug-in hybrid SUV designed to offer luxury, technology and excellent performance."
    }
}
];

document.getElementById("descripcion").style.fontFamily = "sans-serif";

let index = 0;
let idiomaActual = "es";

const carroImg = document.querySelector(".carro img");
const cuerpo = document.querySelector(".cuerpo");
const btnIzq = document.querySelector(".flecha.izquierda");
const btnDer = document.querySelector(".flecha.derecha");
const modelo = document.getElementById("modelo");
const descripcion = document.getElementById("descripcion");

/* =========================
   CARRUSEL
========================= */

function mostrarSlide(i){

    carroImg.classList.add("saliendo");

    setTimeout(() => {

        carroImg.src = slides[i].carro;

        cuerpo.style.backgroundImage = `url('${slides[i].fondo}')`;

        modelo.textContent = slides[i].modelo[idiomaActual];
        descripcion.textContent = slides[i].descripcion[idiomaActual];

        carroImg.classList.remove("saliendo");
        void carroImg.offsetWidth;
        carroImg.classList.add("entrando");

        setTimeout(() => {
            carroImg.classList.remove("entrando");
        },700);

    },300);

}

btnDer.addEventListener("click",()=>{

    index=(index+1)%slides.length;
    mostrarSlide(index);

});

btnIzq.addEventListener("click",()=>{

    index=(index-1+slides.length)%slides.length;
    mostrarSlide(index);

});

window.addEventListener("load",()=>{

    mostrarSlide(index);

});


/* =========================
   TRADUCCIONES
========================= */

const traducciones = {

    es: {

        inicio: "INICIO",
        catalogo: "CATÁLOGO",
        recursos: "RECURSOS",
        contacto: "CONTACTO",

        bienvenida: "Bienvenido a Smart Driver",

        modelos: "DESCUBRE LOS NUEVOS MODELOS",

        tituloRecursos: "RECURSOS SMART DRIVER",

        textoRecursos: "Explora las herramientas y servicios que harán tu experiencia más segura, eficiente y conectada.",

        mapas: "Mapas",
        ofertas: "Catálogo",
        marketplace: "Marketplace",
        feedback: "Feedback",

        /* CONTACTO */
        contactoTag: "CONTACTO",
        contactoTitle: "Estamos para ayudarte",
        contactoDescription: "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

        direccionTitle: "Dirección",
        direccionDescription: "Centro Supérate David FEGRJ",

        telefonoTitle: "Teléfono",

        correoTitle: "Correo",
        correoDescription: "Smart.Driver2027@outlook.com",

        /* FOOTER */
        footerDescription: "Conduce informado, llega seguro",
        horarioTitle: "Lunes a Viernes",
        copy: "Copyright@SmartDriver"

    },

    en: {

        inicio: "HOME",
        catalogo: "CATALOG",
        recursos: "RESOURCES",
        contacto: "CONTACT",

        bienvenida: "Welcome to Smart Driver",

        modelos: "DISCOVER THE NEW MODELS",

        tituloRecursos: "SMART DRIVER RESOURCES",

        textoRecursos: "Explore the tools and services that will make your experience safer, more efficient and connected.",

        mapas: "Maps",
        ofertas: "Catalog",
        marketplace: "Marketplace",
        feedback: "Feedback",

        /* CONTACT */
        contactoTag: "CONTACT",
        contactoTitle: "We're Here to Help",
        contactoDescription: "Do you have questions or would you like more information about our vehicles and services?",

        direccionTitle: "Address",
        direccionDescription: "Centro Supérate David FEGRJ",

        telefonoTitle: "Phone",

        correoTitle: "Email",
        correoDescription: "Smart.Driver2027@outlook.com",

        /* FOOTER */
        footerDescription: "Drive informed, arrive safely",
        horarioTitle: "Monday to Friday",
        copy: "Copyright@SmartDriver"

    }

};


/* =========================
   CAMBIO DE IDIOMA
========================= */

function cambiarIdioma(idioma){

    idiomaActual = idioma;

    const t = traducciones[idioma];

    /* NAV */
    document.getElementById("navInicio").textContent = t.inicio;
    document.getElementById("navCatalogo").textContent = t.catalogo;
    document.getElementById("navRecursos").textContent = t.recursos;
    document.getElementById("navContacto").textContent = t.contacto;

    /* HERO */
    document.getElementById("bienvenida").textContent = t.bienvenida;
    document.getElementById("nuevosModelos").textContent = t.modelos;

    /* RECURSOS */
    document.getElementById("tituloRecursos").textContent = t.tituloRecursos;
    document.getElementById("textoRecursos").textContent = t.textoRecursos;

    document.getElementById("Mapas").textContent = t.mapas;
    document.getElementById("ofertas").textContent = t.ofertas;
    document.getElementById("marketplace").textContent = t.marketplace;
    document.getElementById("feedback").textContent = t.feedback;

    /* CONTACTO */
    document.getElementById("contactoTag").textContent = t.contactoTag;
    document.getElementById("contactoTitle").textContent = t.contactoTitle;
    document.getElementById("contactoDescription").textContent = t.contactoDescription;

    document.getElementById("direccionTitle").textContent = t.direccionTitle;
    document.getElementById("direccionDescription").textContent = t.direccionDescription;

    document.getElementById("telefonoTitle").textContent = t.telefonoTitle;

    document.getElementById("correoTitle").textContent = t.correoTitle;
    document.getElementById("correoDescription").textContent = t.correoDescription;

    /* FOOTER */
    document.getElementById("footerDescription").textContent = t.footerDescription;
    document.getElementById("horarioTitle").textContent = t.horarioTitle;
    document.getElementById("copy").textContent = t.copy;

    /* HTML */
    document.documentElement.lang = idioma;

    /* Guardar idioma */
    localStorage.setItem("idioma", idioma);

    /* Actualizar carrusel al idioma */
    mostrarSlide(index);

}


/* =========================
   BOTONES DE IDIOMA
========================= */

document.getElementById("idiomaBtnEs").addEventListener("click",()=>{

    cambiarIdioma("es");

});

document.getElementById("idiomaBtnEN").addEventListener("click",()=>{

    cambiarIdioma("en");

});


/* =========================
   CARGAR IDIOMA GUARDADO
========================= */

const idiomaGuardado = localStorage.getItem("idioma") || "es";

cambiarIdioma(idiomaGuardado);