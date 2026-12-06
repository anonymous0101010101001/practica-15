
const actividad = document.getElementById("actividad");
const boton = document.getElementById("agregar");
const lista = document.getElementById("lista");

boton.addEventListener("click", function() {

    const texto = actividad.value.trim();

    if (texto === "") {
        alert("Por favor, escribe una actividad.");
        return;
    }

    const nuevoElemento = document.createElement("li");

    nuevoElemento.textContent = texto;
    nuevoElemento.classList.add("actividad");

    lista.append(nuevoElemento);

    actividad.value = "";
});
