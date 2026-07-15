//======================================================
// UTILIDADES
//======================================================

function normalizar(texto){

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .trim();

}

function contiene(texto,palabras){

    texto=normalizar(texto);

    return palabras.some(p=>{

        return texto.includes(
            normalizar(p)
        );

    });

}