// lista.js - Elementos dinámicos para la página de lista de monumentos
// Curso: Programación Web - Código: 213025
// Actividad: Fase 4 - Implementar elementos dinámicos con JavaScript

// ==================== 1. MENSAJES PERSONALIZADOS POR HORA ====================
let idiomaActualLista = 'es';

function actualizarMensajeLista() {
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
    
    const totalMonumentos = document.querySelectorAll('.monumento-card').length;
    
    const mensajes = {
        es: saludo + '! ' + totalMonumentos + ' joyas arquitectónicas. ¿Por cuál empiezas tu ruta?',
        en: obtenerSaludoEnIngles(saludo) + '! ' + totalMonumentos + ' architectural gems. Which one starts your route?',
        fr: obtenerSaludoEnFrances(saludo) + '! ' + totalMonumentos + ' joyaux architecturaux. Par lequel commencez-vous?'
    };
    
    const mensajeElement = document.getElementById('mensajeLista');
    if (mensajeElement) {
        mensajeElement.innerHTML = mensajes[idiomaActualLista] || mensajes.es;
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

// ==================== 2. MENÚ DESPLEGABLE CON mouseover/mouseout ====================
function inicializarMenuDesplegable() {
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

// ==================== 3. TRADUCCIONES ====================
const traduccionesLista = {
    es: {
        idioma: '🌐 Español',
        menuComo: 'Como Funciona',
        menuSobre: 'Sobre Nosotros',
        menuContacto: 'Contacto',
        botonExplorar: 'Explora los monumentos',
        titulo: 'Monumentos Españoles',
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
        titulo: 'Spanish Monuments',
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
        titulo: 'Monuments Espagnols',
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

function cambiarIdiomaLista(idioma) {
    idiomaActualLista = idioma;
    const t = traduccionesLista[idioma];
    
    // Manipulación del DOM
    const elementos = {
        'idiomaActual': t.idioma,
        'menuComo': t.menuComo,
        'menuSobre': t.menuSobre,
        'menuContacto': t.menuContacto,
        'botonExplorar': t.botonExplorar,
        'tituloLista': t.titulo,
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
        if (elemento) elemento.innerText = texto;
    }
    
    actualizarMensajeLista();
}

// ==================== 4. PAGINACIÓN ====================
function setupPagination() {
    const itemsPerPage = 12;
    const cards = document.querySelectorAll('.monumento-card');
    const totalCards = cards.length;
    const totalPages = Math.ceil(totalCards / itemsPerPage);
    
    if (totalPages <= 1) return;
    
    function showPage(page) {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        
        cards.forEach((card, index) => {
            card.style.display = (index >= start && index < end) ? 'block' : 'none';
        });
        
        const paginationLinks = document.querySelectorAll('.paginacion a');
        paginationLinks.forEach(link => {
            link.classList.remove('activo');
            if (parseInt(link.textContent) === page) {
                link.classList.add('activo');
            }
        });
    }
    
    // Agregar eventos a los enlaces de paginación
    const paginationContainer = document.querySelector('.paginacion');
    if (paginationContainer) {
        const links = paginationContainer.querySelectorAll('a');
        links.forEach((link, index) => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const texto = this.textContent;
                let page = 1;
                
                if (texto === 'Primera') page = 1;
                else if (texto === 'Anterior') page = Math.max(1, currentPage - 1);
                else if (texto === 'Siguiente') page = Math.min(totalPages, currentPage + 1);
                else if (texto === 'Última') page = totalPages;
                else page = parseInt(texto);
                
                if (!isNaN(page)) {
                    showPage(page);
                    currentPage = page;
                }
            });
        });
    }
    
    showPage(1);
}

let currentPage = 1;

// ==================== 5. INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    inicializarMenuDesplegable();
    actualizarMensajeLista();
    setInterval(actualizarMensajeLista, 60000);
    setupPagination();
});