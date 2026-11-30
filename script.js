// Estado en memoria
let turnos = [];
let horaSeleccionada = '';

// Referencias del DOM
const inputNombre = document.getElementById('nombre');
const selectServicio = document.getElementById('servicio');
const inputFecha = document.getElementById('fecha');
const botonesHora = document.querySelectorAll('.btn-hora');
const btnReservar = document.getElementById('btn-reservar');
const mensajeError = document.getElementById('mensaje-error');
const listaTurnos = document.getElementById('lista-turnos');
const contadorTurnos = document.getElementById('contador-turnos');

// Establecer la fecha mínima como hoy
const hoy = new Date().toISOString().split('T')[0];
inputFecha.setAttribute('min', hoy);
inputFecha.value = hoy;

// Selección de horario mediante botones
botonesHora.forEach(boton => {
    boton.addEventListener('click', () => {
        botonesHora.forEach(b => b.classList.remove('seleccionado'));
        boton.classList.add('seleccionado');
        horaSeleccionada = boton.getAttribute('data-hora');
        mensajeError.textContent = '';
    });
});

// Formatear fecha YYYY-MM-DD a DD/MM/YYYY
function formatearFecha(fechaISO) {
    const [anio, mes, dia] = fechaISO.split('-');
    return `${dia}/${mes}/${anio}`;
}

// Validar y agregar turno
function reservarTurno() {
    const nombre = inputNombre.value.trim();
    const servicio = selectServicio.value;
    const fecha = inputFecha.value;

    // 1. Validar campos obligatorios
    if (nombre === '' || fecha === '' || horaSeleccionada === '') {
        mensajeError.textContent = '⚠️ Completá tu nombre, la fecha y elegí un horario.';
        return;
    }

    // 2. Validar que el turno no esté ocupado en esa misma fecha y hora
    const turnoOcupado = turnos.some(t => t.fecha === fecha && t.hora === horaSeleccionada);
    if (turnoOcupado) {
        mensajeError.textContent = `⚠️ El horario de las ${horaSeleccionada} ya está reservado para esa fecha.`;
        return;
    }

    mensajeError.textContent = '';

    // 3. Crear y guardar el turno
    const nuevoTurno = {
        id: Date.now(),
        nombre,
        servicio,
        fecha,
        hora: horaSeleccionada
    };

    turnos.push(nuevoTurno);

    // Limpiar formulario
    inputNombre.value = '';
    horaSeleccionada = '';
    botonesHora.forEach(b => b.classList.remove('seleccionado'));

    renderizarTurnos();
}

// Cancelar un turno por ID
function cancelarTurno(id) {
    turnos = turnos.filter(t => t.id !== id);
    renderizarTurnos();
}

// Actualizar la lista en pantalla
function renderizarTurnos() {
    contadorTurnos.textContent = `${turnos.length} ${turnos.length === 1 ? 'turno' : 'turnos'}`;
    listaTurnos.innerHTML = '';

    if (turnos.length === 0) {
        listaTurnos.innerHTML = '<li class="vacio-texto">No hay turnos reservados todavía.</li>';
        return;
    }

    turnos.forEach(turno => {
        const li = document.createElement('li');
        li.className = 'item-turno';

        li.innerHTML = `
            <div class="turno-datos">
                <span class="turno-nombre">${turno.nombre}</span>
                <span class="turno-detalle">${turno.servicio} • ${formatearFecha(turno.fecha)} a las ${turno.hora} hs</span>
            </div>
            <button type="button" class="btn-cancelar">Cancelar</button>
        `;

        li.querySelector('.btn-cancelar').addEventListener('click', () => {
            cancelarTurno(turno.id);
        });

        listaTurnos.appendChild(li);
    });
}

btnReservar.addEventListener('click', reservarTurno);
