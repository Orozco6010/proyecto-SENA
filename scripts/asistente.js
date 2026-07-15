// ======================================================
// ASISTENTE VIRTUAL
// Notaría Segunda de Medellín
// ======================================================

function iniciarAsistente() {

    if(window.asistenteInicializado){
    return;
}

window.asistenteInicializado=true;

    const btnAsistente    = document.getElementById("btnAsistente");
    const ventanaAsistente = document.getElementById("ventanaAsistente");
    const btnCerrar       = document.getElementById("btnCerrar");
    const input           = document.getElementById("inputAsistente");
    const btnEnviar       = document.getElementById("btnEnviar");
    const mensajes        = document.getElementById("mensajesAsistente");
    const estado          = document.getElementById("estadoEscribiendo");

    if (!btnAsistente || !ventanaAsistente) return;

    // ABRIR
    btnAsistente.addEventListener("click", () => {
        ventanaAsistente.classList.remove("oculto");
        input.focus();
    });

    // CERRAR
    btnCerrar.addEventListener("click", () => {
        ventanaAsistente.classList.add("oculto");
    });

    // ENVIAR
    btnEnviar.addEventListener("click", enviarMensaje);

    // ENTER
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            enviarMensaje();
        }
    });

    // AUTO ALTURA
    input.addEventListener("input", () => {
        input.style.height = "48px";
        input.style.height = input.scrollHeight + "px";
    });

    function enviarMensaje() {
        const texto = input.value.trim();
        if (texto === "") return;
        agregarMensaje(texto, "usuario");
        input.value = "";
        input.style.height = "48px";
        responder(texto);
    }

    window.agregarMensaje = function(texto, tipo) {
        const mensaje = document.createElement("div");
        mensaje.className = `mensaje ${tipo}`;
        mensaje.innerHTML = texto;
        mensajes.appendChild(mensaje);
        mensajes.scrollTop = mensajes.scrollHeight;
    };

    window.mostrarEscribiendo = function() {
        estado.classList.remove("oculto");
    };

    window.ocultarEscribiendo = function() {
        estado.classList.add("oculto");
    };
}

function responder(texto) {

    mostrarEscribiendo();

    setTimeout(() => {

    try{

        ocultarEscribiendo();

        const respuesta = MotorAsistente.responder(texto);

        console.log("Respuesta:", respuesta);

        // Historial.agregar("bot", respuesta);

        agregarMensaje(
            respuesta,
            "bot"
        );

    }

    catch(error){

        console.error(error);

        ocultarEscribiendo();

        agregarMensaje(
            "Ha ocurrido un error interno.",
            "bot"
        );

    }

},500);
}

// Espera a que el DOM del asistente esté listo
document.addEventListener("asistenteListo", iniciarAsistente);