function normalizarTexto(texto) {
    return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function detectarIntencion(texto) {
    const textoNormalizado = normalizarTexto(texto);

    for (const categoria of RESPUESTAS_TODAS) {
    for (const palabraClave of categoria.palabras) {
    if (textoNormalizado.includes(normalizarTexto(palabraClave))) {
        return categoria.respuesta;
        }
    }
}

  // Si no encontró ninguna coincidencia, usamos la respuesta desconocida
    return RESPUESTAS_DESCONOCIDAS[0].respuesta;
}

function obtenerRespuesta(texto) {
    return detectarIntencion(texto);
}