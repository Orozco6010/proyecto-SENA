//==================================================
// HISTORIAL DEL CHAT
//==================================================

const Historial = (() => {

    const mensajes = [];

    function agregar(remitente, mensaje) {

        mensajes.push({

            remitente,
            mensaje,
            fecha: Date.now()

        });

    }

    function obtener() {

        return [...mensajes];

    }

    function limpiar() {

        mensajes.length = 0;

    }

    return {

        agregar,
        obtener,
        limpiar

    };

})();