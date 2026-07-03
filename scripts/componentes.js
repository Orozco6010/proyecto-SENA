// =========================
// CARGAR ASISTENTE
// =========================

const esPagina = window.location.pathname.includes("/pages/");
const base = esPagina ? "../" : "./";

fetch(base + "componentes/asistente.html")
    .then(res => res.text())
    .then(html => {
    document.body.insertAdjacentHTML("beforeend", html);

    const asistente = document.createElement("script");
    asistente.src = base + "scripts/asistente.js";
    asistente.onload = () => {
    document.dispatchEvent(new Event("asistenteListo"));
    };
    document.body.appendChild(asistente);
});