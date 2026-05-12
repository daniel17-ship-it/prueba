// portada.js - Elementos dinámicos para la página principal
// Curso: Programación Web - Código: 213025
// Actividad: Fase 4 - Implementar elementos dinámicos con JavaScript

// ==================== 1. MENÚ DESPLEGABLE CON mouseover y mouseout ====================
// Eventos para mostrar/ocultar el menú de idiomas
document.addEventListener('DOMContentLoaded', function() {
    const dropdown = document.querySelector('.dropdown-idiomas');
    
    if (dropdown) {
        // Evento mouseover - muestra el menú desplegable
        dropdown.addEventListener('mouseover', function() {
            const contenido = this.querySelector('.dropdown-contenido');
            if (contenido) {
                contenido.style.display = 'block';
            }
        });
        
        // Evento mouseout - oculta el menú desplegable
        dropdown.addEventListener('mouseout', function() {
            const contenido = this.querySelector('.dropdown-contenido');
            if (contenido) {
                contenido.style.display = 'none';
            }
        });
    }
});

// ==================== 2. SLIDER DE IMÁGENES CON setInterval ====================
let slideIndex = 0;
let slides = [];
let totalSlides = 0;
let autoInterval;

function inicializarSlider() {
    slides = document.querySelectorAll('.slide');
    totalSlides = slides.length;
    
    if (totalSlides > 0) {
        mostrarSlide(0);
        // setInterval para cambio automático cada 3 segundos
        iniciarAutoSlide();
    }
}

function mostrarSlide(index) {
    if (totalSlides === 0) return;
    if (index >= totalSlides) slideIndex = 0;
    if (index < 0) slideIndex = totalSlides - 1;
    
    const slider = document.getElementById('sliderImagenes');
    if (slider) {
        slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    }
}

function cambiarSlide(direccion) {
    slideIndex += direccion;
    mostrarSlide(slideIndex);
    reiniciarAutoSlide();
}

function iniciarAutoSlide() {
    // setInterval como pide la guía
    autoInterval = setInterval(function() {
        slideIndex++;
        mostrarSlide(slideIndex);
    }, 3000);
}

function reiniciarAutoSlide() {
    clearInterval(autoInterval);
    iniciarAutoSlide();
}

// ==================== 3. MENSAJES PERSONALIZADOS POR HORA DEL DÍA ====================
function actualizarMensajePorHora() {
    const fecha = new Date();
    const hora = fecha.getHours();
    let saludo = '';
    
    // Determinar saludo según la hora del día
    if (hora >= 6 && hora < 12) {
        saludo = '🌞 Buenos días';
    } else if (hora >= 12 && hora < 19) {
        saludo = '🌤️ Buenas tardes';
    } else {
        saludo = '🌙 Buenas noches';
    }
    
    const mensajes = {
        es: saludo + '! ¿Cuál de estos monumentos visitarás hoy?',
        en: obtenerSaludoEnIngles(saludo) + '! Which of these monuments will you visit today?',
        fr: obtenerSaludoEnFrances(saludo) + '! Quel monument visiterez-vous aujourd\'hui?'
    };
    
    const mensajeElement = document.getElementById('mensajeDinamico');
    if (mensajeElement) {
        mensajeElement.innerHTML = mensajes[idiomaActual] || mensajes.es;
    }
}

function obtenerSaludoEnIngles(saludo) {
    if (saludo.includes('Buenos días')) return '🌞 Good morning';
    if (saludo.includes('Buenas tardes')) return '🌤️ Good afternoon';
    return '🌙 Good evening';
}

function obtenerSaludoEnFrances(saludo) {
    if (saludo.includes('Buenos días')) return '🌞 Bonjour';
    if (saludo.includes('Buenas tardes')) return '🌤️ Bon après-midi';
    return '🌙 Bonne soirée';
}

// ==================== 4. TRADUCCIONES Y MULTILENGUAJE ====================
const traducciones = {
    es: {
        idioma: '🌐 Español',
        menuComo: 'Como Funciona',
        menuSobre: 'Sobre Nosotros',
        menuContacto: 'Contacto',
        botonExplorar: 'Explora los monumentos',
        heroTitulo: 'Descubre los <br>monumentos de España',
        heroDesc: 'Entérate de los patrimonios históricos y arquitectónicos de España para estar listo en tu próximo viaje.',
        btnExplorar: 'Explóralo aquí',
        stepsTitulo: '⚡ Tu ruta paso a paso para conocer el monumento deseado',
        step1Tit: 'La Esencia',
        step1Text: 'Descubre la imagen icónica y los datos fundamentales que definen este lugar.',
        step2Tit: 'La Historia',
        step2Text: 'El propósito de su creación, el diseño simbólico y el viaje a través de los siglos.',
        step3Tit: 'Detalles sorprendentes',
        step3Text: 'Más allá de los datos oficiales: anécdotas, símbolos ocultos y curiosidades.',
        spainTitulo: 'España monumental',
        spainText1: '<strong>España</strong> es un país donde la historia se levanta en piedra, luz y color.',
        spainText2: 'El centro guarda el peso imperial. En Madrid, el Monasterio de El Escorial impone su severa geometría.',
        callout: '✨ Empieza a conocer España desde aquí para tu viaje ✨',
        testimoniosTit: '🗣️ Que dicen nuestros usuarios',
        testimonio1: '“El contenido logra un equilibrio excelente entre brevedad y profundidad.”',
        testimonio2: '“Tono descriptivo y evocador, más allá de lo informativo.”',
        testimonio3: '“Estructura clara que recorre herencias históricas.”',
        footerTit: '¿Estas listo para conocer los monumentos españoles?',
        footerBoton: 'Explora los Monumentos',
        footerNombre: 'Monumentos de España',
        footerTema: 'Tema',
        footerContacto: 'Contacto',
        footerSobre: 'Sobre Nosotros',
        footerOpinion: 'Danos tu opinión',
        footerComo: 'Como Funciona'
    },
    en: {
        idioma: '🌐 English',
        menuComo: 'How it Works',
        menuSobre: 'About Us',
        menuContacto: 'Contact',
        botonExplorar: 'Explore monuments',
        heroTitulo: 'Discover the <br>monuments of Spain',
        heroDesc: 'Learn about the historical and architectural heritage of Spain.',
        btnExplorar: 'Explore here',
        stepsTitulo: '⚡ Your step by step route to discover the desired monument',
        step1Tit: 'The Essence',
        step1Text: 'Discover the iconic image and fundamental data that define this place.',
        step2Tit: 'The History',
        step2Text: 'The purpose of its creation and the journey through the centuries.',
        step3Tit: 'Surprising Details',
        step3Text: 'Beyond official data: anecdotes, hidden symbols and curiosities.',
        spainTitulo: 'Monumental Spain',
        spainText1: '<strong>Spain</strong> is a country where history rises in stone, light and color.',
        spainText2: 'The center holds the imperial weight. In Madrid, the Monastery of El Escorial.',
        callout: '✨ Start discovering Spain from here for your trip ✨',
        testimoniosTit: '🗣️ What our users say',
        testimonio1: '“The content achieves an excellent balance between brevity and depth.”',
        testimonio2: '“Descriptive and evocative tone, beyond informative.”',
        testimonio3: '“Clear structure that covers historical heritage.”',
        footerTit: 'Are you ready to discover Spanish monuments?',
        footerBoton: 'Explore the Monuments',
        footerNombre: 'Monuments of Spain',
        footerTema: 'Theme',
        footerContacto: 'Contact',
        footerSobre: 'About Us',
        footerOpinion: 'Give us your opinion',
        footerComo: 'How it Works'
    },
    fr: {
        idioma: '🌐 Français',
        menuComo: 'Comment ça marche',
        menuSobre: 'À propos de nous',
        menuContacto: 'Contact',
        botonExplorar: 'Explorer les monuments',
        heroTitulo: 'Découvrez les <br>monuments d\'Espagne',
        heroDesc: 'Découvrez le patrimoine historique et architectural de l\'Espagne.',
        btnExplorar: 'Explorer ici',
        stepsTitulo: '⚡ Votre itinéraire pas à pas',
        step1Tit: 'L\'Essence',
        step1Text: 'Découvrez l\'image emblématique et les données fondamentales.',
        step2Tit: 'L\'Histoire',
        step2Text: 'Le but de sa création et le voyage à travers les siècles.',
        step3Tit: 'Détails surprenants',
        step3Text: 'Au-delà des données officielles : anecdotes et curiosités.',
        spainTitulo: 'Espagne monumentale',
        spainText1: '<strong>L\'Espagne</strong> est un pays où l\'histoire se dresse dans la pierre.',
        spainText2: 'Le centre garde le poids impérial. À Madrid, le monastère de l\'Escorial.',
        callout: '✨ Commencez à découvrir l\'Espagne dès ici ✨',
        testimoniosTit: '🗣️ Ce que disent nos utilisateurs',
        testimonio1: '“Le contenu atteint un excellent équilibre.”',
        testimonio2: '“Ton descriptif et évocateur.”',
        testimonio3: '“Structure claire qui parcourt les héritages.”',
        footerTit: 'Êtes-vous prêt à découvrir les monuments espagnols?',
        footerBoton: 'Explorer les Monuments',
        footerNombre: 'Monuments d\'Espagne',
        footerTema: 'Thème',
        footerContacto: 'Contact',
        footerSobre: 'À propos de nous',
        footerOpinion: 'Donnez votre avis',
        footerComo: 'Comment ça marche'
    }
};

let idiomaActual = 'es';

function cambiarIdioma(idioma) {
    idiomaActual = idioma;
    const t = traducciones[idioma];
    
    // Manipulación del DOM para cambiar textos
    const elementos = {
        'idiomaActual': t.idioma,
        'menuComoFunciona': t.menuComo,
        'menuSobreNosotros': t.menuSobre,
        'menuContacto': t.menuContacto,
        'botonExplorar': t.botonExplorar,
        'hero-title': t.heroTitulo,
        'descripcionHero': t.heroDesc,
        'btnExplorar': t.btnExplorar,
        'stepsTitle': t.stepsTitulo,
        'step1Titulo': t.step1Tit,
        'step1Texto': t.step1Text,
        'step2Titulo': t.step2Tit,
        'step2Texto': t.step2Text,
        'step3Titulo': t.step3Tit,
        'step3Texto': t.step3Text,
        'spainTitle': t.spainTitulo,
        'spainText1': t.spainText1,
        'spainText2': t.spainText2,
        'calloutTexto': t.callout,
        'testimonialsTitle': t.testimoniosTit,
        'testimonio1': t.testimonio1,
        'testimonio2': t.testimonio2,
        'testimonio3': t.testimonio3,
        'footerTitulo': t.footerTit,
        'footerBoton': t.footerBoton,
        'footerNombre': t.footerNombre,
        'footerTema': t.footerTema,
        'footerContacto': t.footerContacto,
        'footerSobre': t.footerSobre,
        'footerOpinion': t.footerOpinion,
        'footerComo': t.footerComo
    };
    
    for (const [id, texto] of Object.entries(elementos)) {
        const elemento = document.getElementById(id);
        if (elemento) {
            if (id === 'hero-title' || id === 'stepsTitle' || id === 'spainText1' || id === 'spainText2' || id === 'calloutTexto' || id === 'testimonialsTitle') {
                elemento.innerHTML = texto;
            } else {
                elemento.innerText = texto;
            }
        }
    }
    
    actualizarMensajePorHora();
}

// ==================== 5. INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    inicializarSlider();
    actualizarMensajePorHora();
    setInterval(actualizarMensajePorHora, 60000); // Actualizar cada minuto
});