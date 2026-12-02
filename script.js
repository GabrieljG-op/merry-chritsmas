const abrirBtn = document.getElementById("abrirBtn");
const inicio = document.getElementById("inicio");
const tarjeta = document.getElementById("tarjeta");

const mecha = document.getElementById("mecha");
const llama = document.getElementById("llama");

const instruccion = document.getElementById("instruccion");
const mensajeFinal = document.getElementById("mensajeFinal");

const musica = document.getElementById("musica");


// ==========================
// ABRIR TARJETA
// ==========================

abrirBtn.addEventListener("click", () => {

    inicio.classList.add("oculto");

    tarjeta.classList.add("visible");

    // Intentar iniciar la música
    musica.play().catch(() => {
        console.log("El navegador bloqueó la reproducción automática.");
    });

});


// ==========================
// ENCENDER VELA
// ==========================

mecha.addEventListener("click", () => {

    // Encender llama
    llama.classList.add("encendida");

    // Activar luces y fuegos artificiales
    tarjeta.classList.add("encendida");

    // Cambiar instrucción
    instruccion.textContent = "✨ La luz se ha encendido ✨";

    // Mostrar mensaje después de un pequeño retraso
    setTimeout(() => {

        mensajeFinal.classList.add("mostrar");

    }, 1800);

});