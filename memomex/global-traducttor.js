document.addEventListener("DOMContentLoaded", () => {
    const idiomaActual = localStorage.getItem('idioma_app') || 'es';
    
    if (typeof traducciones !== 'undefined' && traducciones[idiomaActual]) {
        const elementos = document.querySelectorAll('[data-i18n]');
        
        elementos.forEach(el => {
            const clave = el.getAttribute('data-i18n');
            if (traducciones[idiomaActual][clave]) {
                el.textContent = traducciones[idiomaActual][clave];
            }
        });
    }
});