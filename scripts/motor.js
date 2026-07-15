//======================================================
// MOTOR DEL ASISTENTE
// Notaría Segunda de Medellín
//======================================================

const MotorAsistente = (()=>{

    function limpiar(texto){

        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g,"")
            .trim();

    }

    function respuestaDesconocida(){

        return RESPUESTAS_DESCONOCIDAS[0].respuesta;

    }

    function obtenerRespuesta(texto){

        texto = limpiar(texto);

        for(const categoria of RESPUESTAS){

            for(const grupo of categoria){

                const coincide = grupo.palabras.some(palabra=>{

                    return texto.includes(
                        limpiar(palabra)
                    );

                });

                if(coincide){

                    if(typeof grupo.respuesta==="function"){

                        return grupo.respuesta(texto);

                    }

                    return grupo.respuesta;

                }

            }

        }

        return respuestaDesconocida();

    }

    return{

        responder:obtenerRespuesta

    }

})();