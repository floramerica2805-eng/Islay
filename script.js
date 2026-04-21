// ==========================
// 🌎 DATOS CURIOSOS PRO
// ==========================
const datos = [
    "Los humedales de Mejía están reconocidos como sitio RAMSAR por su importancia ecológica.",
    "Islay está influenciada por la corriente de Humboldt, clave para su biodiversidad marina.",
    "El puerto de Matarani es uno de los más profundos del Perú y estratégico para exportaciones.",
    "Las garúas costeras permiten la existencia de vida en zonas áridas.",
    "Más de 200 especies de aves han sido registradas en Islay.",
    "El valle de Tambo posee sistemas agrícolas desde épocas prehispánicas.",
    "Islay tiene alto potencial para energía solar por su radiación.",
    "Es parte del corredor biológico costero del sur peruano.",
    "Su economía conecta el sur del Perú con mercados internacionales.",
    "Algunas playas presentan arena volcánica oscura."
];

function mostrarDato() {
    const random = Math.floor(Math.random() * datos.length);
    const elemento = document.getElementById("dato");

    elemento.style.opacity = 0;

    setTimeout(() => {
        elemento.innerText = datos[random];
        elemento.style.opacity = 1;
    }, 300);
}


// ==========================
// 🎮 QUIZ MEJORADO TOTAL
// ==========================
const preguntas = [
    {
        pregunta: "¿Qué corriente marina influye en Islay?",
        respuestas: ["Humboldt", "Atlántica", "Ártica"],
        correcta: 0
    },
    {
        pregunta: "¿Qué ecosistema es sitio RAMSAR?",
        respuestas: ["Humedales de Mejía", "Selva", "Cordillera"],
        correcta: 0
    },
    {
        pregunta: "¿Qué caracteriza al puerto de Matarani?",
        respuestas: ["Gran profundidad", "Altura", "Frío extremo"],
        correcta: 0
    }
];

let indice = 0;
let puntaje = 0;
let errores = [];
let respondida = false;


// ==========================
// CARGAR PREGUNTA
// ==========================
function cargarPregunta() {

    if (indice >= preguntas.length) {
        mostrarResultados();
        return;
    }

    respondida = false;

    const preguntaActual = preguntas[indice];

    // TEXTO
    document.getElementById("pregunta").innerHTML =
        `Pregunta ${indice + 1} de ${preguntas.length}<br><strong>${preguntaActual.pregunta}</strong>`;

    // PROGRESO REAL CORREGIDO
    const progreso = (indice / preguntas.length) * 100;
    document.getElementById("progreso").style.width = progreso + "%";

    // LIMPIAR RESPUESTAS
    const contenedor = document.getElementById("respuestas");
    contenedor.innerHTML = "";

    preguntaActual.respuestas.forEach((resp, i) => {
        const btn = document.createElement("button");
        btn.innerText = resp;

        btn.onclick = () => verificarRespuesta(i, btn);

        contenedor.appendChild(btn);
    });

    document.getElementById("mensaje").innerHTML = "";
}


// ==========================
// VERIFICAR RESPUESTA
// ==========================
function verificarRespuesta(i, botonSeleccionado) {

    if (respondida) return;

    respondida = true;

    const correcta = preguntas[indice].correcta;
    const botones = document.querySelectorAll("#respuestas button");

    botones.forEach((btn, index) => {
        btn.disabled = true;

        if (index === correcta) {
            btn.style.background = "#2a9d8f"; // verde
        }

        if (index === i && i !== correcta) {
            btn.style.background = "#e63946"; // rojo
        }
    });

    if (i === correcta) {
        puntaje++;
        document.getElementById("mensaje").innerHTML = "✔ Respuesta correcta";
        document.getElementById("mensaje").className = "correcto";
        document.getElementById("correcto").play();
    } else {
        errores.push({
            pregunta: preguntas[indice].pregunta,
            correcta: preguntas[indice].respuestas[correcta]
        });

        document.getElementById("mensaje").innerHTML = "❌ Respuesta incorrecta";
        document.getElementById("mensaje").className = "incorrecto";
        document.getElementById("incorrecto").play();
    }
}


// ==========================
// SIGUIENTE PREGUNTA
// ==========================
function siguientePregunta() {

    if (!respondida) {
        document.getElementById("mensaje").innerHTML = "⚠️ Responde primero";
        return;
    }

    indice++;

    // 🔥 AHORA SÍ LLEGA AL 100% EN LA ÚLTIMA
    const progreso = (indice / preguntas.length) * 100;
    document.getElementById("progreso").style.width = progreso + "%";

    cargarPregunta();
}


// ==========================
// RESULTADOS FINALES
// ==========================
function mostrarResultados() {

    let mensajeFinal = "";

    if (puntaje === preguntas.length) {
        mensajeFinal = "🏆 Excelente, eres experto";
    } else if (puntaje >= 2) {
        mensajeFinal = "👍 Muy buen trabajo";
    } else {
        mensajeFinal = "📚 Sigue practicando";
    }

    let html = `
        <h2>${mensajeFinal}</h2>
        <h3>Puntaje: ${puntaje}/${preguntas.length}</h3>
    `;

    if (errores.length > 0) {
        html += "<h4>Revisa tus errores:</h4>";

        errores.forEach(e => {
            html += `
            <p class="incorrecto">
            ❓ ${e.pregunta}<br>
            ✔ Correcta: ${e.correcta}
            </p>`;
        });
    }

    html += `<button onclick="reiniciarQuiz()">🔄 Reintentar</button>`;

    document.getElementById("quiz-container").innerHTML = html;

    // BARRA COMPLETA FINAL
    document.getElementById("progreso").style.width = "100%";
}


// ==========================
// REINICIAR QUIZ
// ==========================
function reiniciarQuiz() {

    indice = 0;
    puntaje = 0;
    errores = [];

    document.getElementById("quiz-container").innerHTML = `
        <p id="pregunta"></p>
        <div id="respuestas"></div>
        <p id="mensaje"></p>
        <button onclick="siguientePregunta()">Siguiente</button>
    `;

    cargarPregunta();
}


// ==========================
// 🌙 MODO OSCURO
// ==========================
function modoOscuro() {
    document.body.classList.toggle("dark");
}


// ==========================
// INICIO
// ==========================
cargarPregunta();