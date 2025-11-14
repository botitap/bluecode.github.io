document.addEventListener('DOMContentLoaded', function() {
    const botonCodigoAzul = document.getElementById('botonCodigoAzul');
    const body = document.body;
    
    function generarPitido() {

        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        const oscilador = audioContext.createOscillator();

        const ganancia = audioContext.createGain();
        
        oscilador.type = 'sine'; 
        oscilador.frequency.setValueAtTime(800, audioContext.currentTime); 
    
        ganancia.gain.setValueAtTime(0.5, audioContext.currentTime);
        
        oscilador.connect(ganancia);
        ganancia.connect(audioContext.destination);

        oscilador.start();
        
        setTimeout(() => {
            oscilador.stop();
        }, 3000);
    }
    
    botonCodigoAzul.addEventListener('click', function() {
    
        body.classList.add('titilar');
    
        generarPitido();
        
        setTimeout(function() {
            body.classList.remove('titilar');
        }, 5000);
    });
});