const estado = document.getElementById("estado");
const filas = document.querySelectorAll("#tablaApuestas tr");
const contador = document.getElementById("contador");

estado.addEventListener("change", function () {

    const valor = estado.value;
    let visibles = 0;

    filas.forEach(function (fila) {

        const estadoFila = fila.dataset.estado;

        if (valor === "todos" || estadoFila === valor) {
            fila.style.display = "";
            visibles++;
        } else {
            fila.style.display = "none";
        }

    });

    contador.textContent = visibles;
});

const fecha = document.getElementById("fecha");

fecha.addEventListener("change", function () {

    if (fecha.value !== "") {
        alert("Filtro de fecha seleccionado: " + fecha.value);
    }

});

document.getElementById("anterior").addEventListener("click", function () {
    alert("Esta es la primera página.");
});

document.getElementById("siguiente").addEventListener("click", function () {
    alert("Página siguiente.");
});

document.querySelector(".deposito").addEventListener("click", function () {
    alert("Función de depósito de la maqueta.");
});

document.querySelector(".retirar").addEventListener("click", function () {
    alert("Función de retiro de la maqueta.");
});

const deportes = document.querySelectorAll(".deporte");

deportes.forEach(function (deporte) {

    deporte.addEventListener("click", function () {

        const nombre = deporte.querySelector("span").textContent;

        alert("Seleccionaste: " + nombre);

    });

});