// monumento.js - Elementos dinámicos para la página de detalle del monumento
// Curso: Programación Web - Código: 213025
// Actividad: Fase 4 - Implementar elementos dinámicos con JavaScript

// ==================== 1. SLIDER DE IMÁGENES CON setInterval ====================
let slideIndex = 0;
let slides = [];
let totalSlides = 0;
let autoInterval;

function inicializarSliderDetalle() {
    slides = document.querySelectorAll('.slide');
    totalSlides = slides.length;
    
    if (totalSlides > 0) {
        mostrarSlideDetalle(0);
        iniciarAutoSlideDetalle();
    }
}

function mostrarSlideDetalle(index) {
    if (totalSlides === 0) return;
    if (index >= totalSlides) slideIndex = 0;
    if (index < 0) slideIndex = totalSlides - 1;
    
    const slider = document.getElementById('sliderImagenes');
    if (slider) {
        slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    }
}

function cambiarSlideDetalle(direccion) {
    slideIndex += direccion;
    mostrarSlideDetalle(slideIndex);
    reiniciarAutoSlideDetalle();
}

function iniciarAutoSlideDetalle() {
    // setInterval como pide la guía
    autoInterval = setInterval(function() {
        slideIndex++;
        mostrarSlideDetalle(slideIndex);
    }, 3000);
}

function reiniciarAutoSlideDetalle() {
    clearInterval(autoInterval);
    iniciarAutoSlideDetalle();
}

// ==================== 2. MENSAJES PERSONALIZADOS POR HORA ====================
let idiomaActual = 'es';

function actualizarMensajeDetalle() {
    const fecha = new Date();
    const hora = fecha.getHours();
    let saludo = '';
    
    if (hora >= 6 && hora < 12) {
        saludo = '🌞 Buenos días';
    } else if (hora >= 12 && hora < 19) {
        saludo = '🌤️ Buenas tardes';
    } else {
        saludo = '🌙 Buenas noches';
    }
    
    const mensajes = {
        es: saludo + '! Bienvenido a la Fuente de Cibeles, uno de los monumentos más emblemáticos de Madrid.',
        en: obtenerSaludoEnIngles(saludo) + '! Welcome to the Fuente de Cibeles, one of the most emblematic monuments of Madrid.',
        fr: obtenerSaludoEnFrances(saludo) + '! Bienvenue à la Fuente de Cibeles, l\'un des monuments les plus emblématiques de Madrid.'
    };
    
    const mensajeElement = document.getElementById('mensajeDinamicoDetalle');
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

// ==================== 3. MENÚ DESPLEGABLE CON mouseover/mouseout ====================
function inicializarMenuDesplegableDetalle() {
    const dropdown = document.querySelector('.dropdown-idiomas');
    
    if (dropdown) {
        dropdown.addEventListener('mouseover', function() {
            const contenido = this.querySelector('.dropdown-contenido');
            if (contenido) contenido.style.display = 'block';
        });
        
        dropdown.addEventListener('mouseout', function() {
            const contenido = this.querySelector('.dropdown-contenido');
            if (contenido) contenido.style.display = 'none';
        });
    }
}

// ==================== 4. MODAL PARA GALERÍA DE IMÁGENES ====================
function abrirModal(urlImagen) {
    const modal = document.getElementById('modalImagen');
    const imgGrande = document.getElementById('imagenGrande');
    
    if (modal && imgGrande) {
        imgGrande.src = urlImagen;
        modal.style.display = 'block';
        modal.setAttribute('aria-hidden', 'false');
    }
}

function cerrarModal(event) {
    const modal = document.getElementById('modalImagen');
    if (modal) {
        if (event) event.stopPropagation();
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
    }
}

// Cerrar modal con tecla Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('modalImagen');
        if (modal && modal.style.display === 'block') {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        }
    }
});

// ==================== 5. TRADUCCIONES COMPLETAS ====================
const traducciones = {
    es: {
        idioma: '🌐 Español',
        menuComo: 'Como Funciona',
        menuSobre: 'Sobre Nosotros',
        menuContacto: 'Contacto',
        botonExplorar: 'Explora los monumentos',
        titulo: 'Fuente de Cibeles',
        queEsTit: '¿Qué es y por qué se construyó?',
        queEs1: 'La Fuente de Cibeles es una de las fuentes monumentales más famosas de Madrid, que representa a la diosa romana de la fertilidad, Cibeles, sobre un carro tirado por leones.',
        queEs2: 'Esta fuente neoclásica fue diseñada por el arquitecto Ventura Rodríguez y esculpida por Francisco Gutiérrez (la diosa Cibeles) y Roberto Michel (los leones).',
        historiaTit: 'Breve historia de la Fuente de Cibeles',
        timeline1Tit: 'El Encargo Real',
        timeline1Text: 'Carlos III ordena al arquitecto Ventura Rodríguez el diseño de la fuente.',
        timeline2Tit: 'Culminación Escultórica',
        timeline2Text: 'Se finaliza el conjunto labrado en mármol de Montesclaros.',
        timeline3Tit: 'Inicio del Funcionamiento',
        timeline3Text: 'Tras completar las canalizaciones, la fuente comienza a verter agua oficialmente.',
        timeline4Tit: 'Transición Ornamental',
        timeline4Text: 'Se prioriza su función estética y decorativa sobre el consumo humano.',
        timeline5Tit: 'El Gran Traslado',
        timeline5Text: 'La fuente se mueve al centro de la plaza y se eleva 3 metros.',
        ubicacionTit: 'Ubicación',
        visitantesTit: 'Visitantes',
        curiosidadesTit: 'Curiosidades',
        fotosTit: 'Fotos',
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
        titulo: 'Fuente de Cibeles',
        queEsTit: 'What is it and why was it built?',
        queEs1: 'The Fuente de Cibeles is one of the most famous monumental fountains in Madrid, representing the Roman goddess of fertility, Cybele, on a chariot pulled by lions.',
        queEs2: 'This neoclassical fountain was designed by architect Ventura Rodríguez and sculpted by Francisco Gutiérrez and Roberto Michel.',
        historiaTit: 'Brief history of the Fuente de Cibeles',
        timeline1Tit: 'The Royal Commission',
        timeline1Text: 'Carlos III orders architect Ventura Rodríguez to design the fountain.',
        timeline2Tit: 'Sculptural Culmination',
        timeline2Text: 'The ensemble carved in Montesclaros marble is completed.',
        timeline3Tit: 'Start of Operation',
        timeline3Text: 'After completing the pipelines, the fountain officially begins to flow water.',
        timeline4Tit: 'Ornamental Transition',
        timeline4Text: 'Its aesthetic and decorative function is prioritized.',
        timeline5Tit: 'The Great Move',
        timeline5Text: 'The fountain is moved to the center of the square and raised 3 meters.',
        ubicacionTit: 'Location',
        visitantesTit: 'Visitors',
        curiosidadesTit: 'Curiosities',
        fotosTit: 'Photos',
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
        titulo: 'Fuente de Cibeles',
        queEsTit: 'Qu\'est-ce que c\'est et pourquoi a-t-elle été construite?',
        queEs1: 'La Fuente de Cibeles est l\'une des fontaines monumentales les plus célèbres de Madrid, représentant la déesse romaine de la fertilité, Cybèle.',
        queEs2: 'Cette fontaine néoclassique a été conçue par l\'architecte Ventura Rodríguez.',
        historiaTit: 'Brève histoire de la Fuente de Cibeles',
        timeline1Tit: 'La Commande Royale',
        timeline1Text: 'Charles III ordonne à l\'architecte Ventura Rodríguez de concevoir la fontaine.',
        timeline2Tit: 'Aboutissement Sculptural',
        timeline2Text: 'L\'ensemble sculpté dans le marbre de Montesclaros est terminé.',
        timeline3Tit: 'Début du Fonctionnement',
        timeline3Text: 'Après l\'achèvement des canalisations, la fontaine commence à déverser de l\'eau.',
        timeline4Tit: 'Transition Ornementale',
        timeline4Text: 'Sa fonction esthétique et décorative est priorisée.',
        timeline5Tit: 'Le Grand Transfert',
        timeline5Text: 'La fontaine est déplacée au centre de la place et surélevée de 3 mètres.',
        ubicacionTit: 'Emplacement',
        visitantesTit: 'Visiteurs',
        curiosidadesTit: 'Curiosités',
        fotosTit: 'Photos',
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

function cambiarIdiomaDetalle(idioma) {
    idiomaActual = idioma;
    const t = traducciones[idioma];
    
    // Manipulación del DOM
    const elementosTexto = {
        'idiomaActual': t.idioma,
        'menuComo': t.menuComo,
        'menuSobre': t.menuSobre,
        'menuContacto': t.menuContacto,
        'botonExplorar': t.botonExplorar,
        'tituloMonumento': t.titulo,
        'queEsTitulo': t.queEsTit,
        'queEsTexto1': t.queEs1,
        'queEsTexto2': t.queEs2,
        'historiaTitulo': t.historiaTit,
        'timeline1Tit': t.timeline1Tit,
        'timeline1Text': t.timeline1Text,
        'timeline2Tit': t.timeline2Tit,
        'timeline2Text': t.timeline2Text,
        'timeline3Tit': t.timeline3Tit,
        'timeline3Text': t.timeline3Text,
        'timeline4Tit': t.timeline4Tit,
        'timeline4Text': t.timeline4Text,
        'timeline5Tit': t.timeline5Tit,
        'timeline5Text': t.timeline5Text,
        'ubicacionTitulo': t.ubicacionTit,
        'visitantesTitulo': t.visitantesTit,
        'curiosidadesTitulo': t.curiosidadesTit,
        'fotosTitulo': t.fotosTit,
        'footerTitulo': t.footerTit,
        'footerBoton': t.footerBoton,
        'footerNombre': t.footerNombre,
        'footerTema': t.footerTema,
        'footerContacto': t.footerContacto,
        'footerSobre': t.footerSobre,
        'footerOpinion': t.footerOpinion,
        'footerComo': t.footerComo
    };
    
    for (const [id, texto] of Object.entries(elementosTexto)) {
        const elemento = document.getElementById(id);
        if (elemento) elemento.innerText = texto;
    }
    
    actualizarMensajeDetalle();
}

// ==================== 6. INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    inicializarSliderDetalle();
    inicializarMenuDesplegableDetalle();
    actualizarMensajeDetalle();
    setInterval(actualizarMensajeDetalle, 60000);
});