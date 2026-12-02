// audio-manager.js - Gestor global de audio persistente y seguro

// 1. Declarar la función globalmente de inmediato para que el onclick del botón la reconozca siempre
window.cambiarEstadoMusica = function(activar) {
    let audioFondo = document.getElementById('musicaFondoGlobal');
    if (!audioFondo) {
        audioFondo = crearAudioGlobal();
    }
    
    if (activar) {
        localStorage.setItem('musica_estado', 'encendido');
        audioFondo.play().catch(e => console.log("Reproducción bloqueada por políticas del navegador"));
    } else {
        localStorage.setItem('musica_estado', 'apagado');
        audioFondo.pause();
    }
};

// Función auxiliar para crear el elemento de audio de forma segura
function crearAudioGlobal() {
    let audioFondo = document.getElementById('musicaFondoGlobal');
    if (!audioFondo) {
        audioFondo = document.createElement('audio');
        audioFondo.id = 'musicaFondoGlobal';
        audioFondo.loop = true;
        audioFondo.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
        
        // Añadir al body de forma segura (si el body aún no existe, espera a que cargue)
        if (document.body) {
            document.body.appendChild(audioFondo);
        } else {
            document.addEventListener('DOMContentLoaded', () => {
                if (!document.getElementById('musicaFondoGlobal')) {
                    document.body.appendChild(audioFondo);
                }
            });
        }
    }
    return audioFondo;
}

// 2. Inicialización automática al cargar el DOM de cualquier página
document.addEventListener('DOMContentLoaded', () => {
    let audioFondo = crearAudioGlobal();
    const estadoMusica = localStorage.getItem('musica_estado') || 'apagado';
    const volumenGuardado = localStorage.getItem('volumen_app') || '0.5';

    audioFondo.volume = parseFloat(volumenGuardado);
    
    // Sincronizar la barra deslizante de volumen si existe en la vista actual
    const inputVolumen = document.getElementById('volumenMusica');
    if (inputVolumen) {
        inputVolumen.value = volumenGuardado;
    }

    if (estadoMusica === 'encendido') {
        audioFondo.play().catch(error => {
            console.log("El navegador requiere interacción previa del usuario para reproducir audio.");
        });
    }
});