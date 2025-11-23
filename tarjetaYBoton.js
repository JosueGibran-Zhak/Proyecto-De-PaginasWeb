let tareas = [];

// ------------------ CREAR TARJETA MINI ------------------
function crearTareaMini(tarea) {
    return `
    <div class="tarea-mini ${tarea.estado}-mini" onclick="abrirTarea(${tarea.id})">
        <span>${tarea.id}</span>
        <span class="titulo-mini">${tarea.nombre}</span>
        <span class="mini-fecha">${tarea.entrega}</span>
        <span class="mini-encargado">${tarea.encargado}</span>
        <span class="mini-estado">
            <span class="punto"></span> ${formatearEstado(tarea.estado)}
        </span>
    </div>
    `;
}

// ------------------ CREAR TARJETA COMPLETA ------------------
function crearTareaCompleta(t) {
    return `
    <div class="tarea ${t.estado} animar-zoom">

        <button class="btn-cerrar" onclick="cerrarTarea()">Cerrar</button>
        <button class="btn-editar" onclick="editarTarea(${t.id})">Editar</button>

        <div class="tarea-header">
            <span class="punto"></span>
            <span class="label">Estatus:</span>
            <span class="estatus">${formatearEstado(t.estado)}</span>
        </div>

        <div class="tarea-body">
            <ul>
                <li><strong>ID:</strong> ${t.id}</li>
                <li><strong>Nombre:</strong> ${t.nombre}</li>
                <li><strong>Encargado:</strong> ${t.encargado}</li>
                <li><strong>Fecha de asignación:</strong> ${t.asignacion}</li>
                <li><strong>Fecha de entrega:</strong> ${t.entrega}</li>
            </ul>
        </div>

        <div class="tarea-descripcion">
            <strong>Descripción: </strong>${t.descripcion}
        </div>
    </div>`;
}
function editarTarea(id) {
    const t = tareas.find(x => x.id === id);

    // Llenar formulario con los datos actuales
    f_nombre.value = t.nombre;
    f_encargado.value = t.encargado;
    f_asignacion.value = t.asignacion;
    f_entrega.value = t.entrega;
    f_estado.value = t.estado;
    f_descripcion.value = t.descripcion;

    // Guardamos ID que se está editando
    window.editandoID = id;

    // Abrir formulario
    modalFormulario.classList.add("activo");

    // Cerrar la tarjeta grande al abrir formulario
    modalTarea.classList.remove("activo");
}


// ------------------ CAMBIA LOS ESTADOS ------------------
function formatearEstado(e){
    return {
        "completado": "Completado",
        "en-proceso": "En proceso",
        "pendiente": "Pendiente",
        "vencida": "Vencida"
    }[e];
}

// ------------------ ABRIR TARJETA/TARJETA ------------------
function abrirTarea(id) {
    const tarea = tareas.find(t => t.id === id);

    const cont = document.getElementById("tareaCompleta");
    cont.innerHTML = crearTareaCompleta(tarea);

    document.getElementById("modalTarea").classList.add("activo");
}

// ------------------ CERRAR TARJETA ------------------
function cerrarTarea() {
    document.getElementById("modalTarea").classList.remove("activo");
}

// ------------------ BOTÓN PARA CREAR ------------------
document.getElementById("btnNuevaTarea").onclick = function () {
    document.getElementById("modalFormulario").classList.add("activo");
};

// ------------------ CERRAR FORMULARIO AL HACER CLICK AFUERA ------------------
document.getElementById("modalFormulario").onclick = function(e){
    if (e.target.id === "modalFormulario") {
        this.classList.remove("activo");
    }
};

// ------------------ CREAR TAREA DESDE EL FORMULARIO ------------------
document.getElementById("btnCrearTarea").onclick = function () {
    // VALIDACIONES
    if (document.getElementById("f_nombre").value.trim() === "")
        return alert("Ingresa el nombre de la tarea.");

    if (document.getElementById("f_encargado").value.trim() === "")
        return alert("Ingresa el encargado.");

    if (document.getElementById("f_asignacion").value === "")
        return alert("Debes seleccionar la fecha de asignación.");

    if (document.getElementById("f_entrega").value === "")
        return alert("Debes seleccionar la fecha de entrega.");

    // Si estamos editando
    if (window.editandoID) {
        const t = tareas.find(x => x.id === window.editandoID);

        t.nombre = f_nombre.value;
        t.encargado = f_encargado.value;
        t.asignacion = f_asignacion.value;
        t.entrega = f_entrega.value;
        t.estado = f_estado.value;
        t.descripcion = f_descripcion.value;

        // Volver a pintar mini cards
        miniContainer.innerHTML = "";
        tareas.forEach(tar => miniContainer.innerHTML += crearTareaMini(tar));

        // Cerrar formulario
        modalFormulario.classList.remove("activo");

        // Limpiar modo edición
        window.editandoID = null;

        return;
    }

    const nueva = {
        id: tareas.length + 1,
        nombre: document.getElementById("f_nombre").value,
        encargado: document.getElementById("f_encargado").value,
        asignacion: document.getElementById("f_asignacion").value,
        entrega: document.getElementById("f_entrega").value,
        estado: document.getElementById("f_estado").value,
        descripcion: document.getElementById("f_descripcion").value
    };

    tareas.push(nueva);

    // Agregar tarjeta mini
    miniContainer.innerHTML += crearTareaMini(nueva);

    // Cerrar formulario
    document.getElementById("modalFormulario").classList.remove("activo");

    // Limpiar inputs
    document.querySelector(".formulario").reset();
};
