// ==== CAMBIO ENTRE SECCIONES ====
const enlaces = document.querySelectorAll('.nav-link');
const secciones = document.querySelectorAll('section');

enlaces.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const destino = link.dataset.seccion;

        secciones.forEach(sec => sec.classList.remove('activo'));
        document.getElementById(destino).classList.add('activo');
    });
});
// ==== ACTIVIDADES SIMPLES POR UNIDAD ====
const botones = document.querySelectorAll('.boton-actividad');
const divActividad = document.getElementById('actividad');
const pregunta = document.getElementById('pregunta');
const opcionesDiv = document.getElementById('opciones');
const cerrarBtn = document.getElementById('cerrar');
const actividades = {
    1: {
        pregunta: "¿Qué número se encuentra entre el 44 y 46?",
        opciones: [
            "40",
            "43",
            "45"
        ],
        correcta: 2
    },
2: {
        pregunta: "¿Cuánto es 5 + 4?",
        opciones: ["9", "7", "54"],
        correcta: 0
    },
3: {
        pregunta: "¿Cuánto es 8 - 3?",
        opciones: ["7", "5", "9"],
        correcta: 1
    }
};
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const unidad = boton.dataset.unidad;
        mostrarActividad(unidad);
    });
});
function mostrarActividad(unidad) {
    const act = actividades[unidad];
    pregunta.textContent = act.pregunta;
    opcionesDiv.innerHTML = "";
act.opciones.forEach((opcion, i) => {
        const btn = document.createElement('button');
        btn.textContent = opcion;
        btn.addEventListener('click', () => {
            if (i === act.correcta) {
                alert("¡Correcto!");
            } else {
                alert("Intenta otra vez.");
            }
        });
        opcionesDiv.appendChild(btn);
    });
divActividad.classList.remove('oculto');
}

cerrarBtn.addEventListener('click', () => {
    divActividad.classList.add('oculto');
});