document.addEventListener("DOMContentLoaded", () => {
    configurarFormulario();
    configurarFiltrosProyectos();
});

function configurarFormulario() {
    const formulario = document.getElementById("formularioContacto");
    const alerta = document.getElementById("mensajeEnviado");

    if (!formulario) return;

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        evento.stopPropagation();

        if (formulario.checkValidity()) {
            alerta.classList.remove("d-none");
            formulario.reset();
            formulario.classList.remove("was-validated");
        } else {
            alerta.classList.add("d-none");
            formulario.classList.add("was-validated");
        }
    });
}

function configurarFiltrosProyectos() {
    const botones = document.querySelectorAll(".filtro-btn");
    const tarjetas = document.querySelectorAll(".item-proyecto");

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            const filtro = boton.getAttribute("data-filtro");

            botones.forEach((b) => {
                b.classList.remove("active", "btn-dark");
                b.classList.add("btn-outline-dark");
            });
            boton.classList.remove("btn-outline-dark");
            boton.classList.add("active", "btn-dark");

            tarjetas.forEach((tarjeta) => {
                const categoria = tarjeta.getAttribute("data-categoria");
                if (filtro === "todos" || categoria === filtro) {
                    tarjeta.classList.remove("d-none");
                } else {
                    tarjeta.classList.add("d-none");
                }
            });
        });
    });
}

function mostrarProyecto(titulo, descripcion, tecnologias) {
    document.getElementById("tituloModal").textContent = titulo;
    document.getElementById("descripcionModal").textContent = descripcion;
    document.getElementById("tecnologiasModal").textContent = tecnologias;

    const modalEl = document.getElementById("detalleProyectoModal");
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
}
