// ======================================================
// COMPONENTES
// Notaría Segunda de Medellín
// ======================================================

(() => {

    // Evita cargar el asistente dos veces
    if (window.asistenteCargado) return;
    window.asistenteCargado = true;

    const esPagina = window.location.pathname.includes("/pages/");
    const base = esPagina ? "../" : "./";

    async function cargarAsistente() {

        try {

            const respuesta = await fetch(base + "componentes/asistente.html");

            if (!respuesta.ok) {
                throw new Error("No fue posible cargar asistente.html");
            }

            const html = await respuesta.text();

            document.body.insertAdjacentHTML("beforeend", html);

            await cargarScript(base + "scripts/asistente.js");

            document.dispatchEvent(
                new Event("asistenteListo")
            );

        }

        catch(error){

            console.error(
                "Error cargando el asistente:",
                error
            );

        }

    }

    function cargarScript(src){

        return new Promise((resolve,reject)=>{

            const script=document.createElement("script");

            script.src=src;

            script.onload=resolve;

            script.onerror=reject;

            document.body.appendChild(script);

        });

    }

    if(document.readyState==="loading"){

        document.addEventListener(
            "DOMContentLoaded",
            cargarAsistente
        );

    }else{

        cargarAsistente();

    }

})();