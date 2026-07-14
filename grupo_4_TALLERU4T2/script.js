/* ==========================================================================
   BASE DE DATOS DE CONTENIDO DINÁMICO
   ========================================================================== */
const etapasHidrologicas = {
  evaporacion: {
    titulo: "Fase 1: La Evaporación Estelar",
    badge: "Fase de Ascenso",
    descripcion: "El ciclo se activa bajo la influencia del Sol, el cual calienta el agua superficial de masas oceánicas, lagunas y ríos. Este proceso provoca que las moléculas líquidas adquieran energía térmica y se transformen en estado gaseoso (vapor), elevándose hacia la atmósfera.",
    imagen: "evaporacion.png",
    caption: "Transición de estado líquido a gaseoso impulsado por radiación solar."
  },
  condensacion: {
    titulo: "Fase 2: La Condensación Atmosférica",
    badge: "Fase de Agrupamiento",
    descripcion: "A medida que el vapor de agua asciende, se encuentra con temperaturas bajas en las capas superiores. Al enfriarse, el gas sufre una transición inversa volviendo a microgotas líquidas suspendidas en el aire, dando origen a las nubes y niebla.",
    imagen: "condensacion.png",
    caption: "Formación de nubes a partir de agua condensada."
  },
  precipitacion: {
    titulo: "Fase 3: La Precipitación Gravitatoria",
    badge: "Fase de Retorno",
    descripcion: "Dentro de la nube, las microgotas colisionan entre sí aumentando su volumen. Cuando superan el límite crítico de sustentación por las corrientes de viento, la gravedad las desplaza hacia la tierra en forma de lluvia, granizo o nieve.",
    imagen: "precipitacion.png",
    caption: "Liberación de masa hídrica de vuelta a la biosfera firme."
  },
  escorrentia: {
    titulo: "Fase 4: Infiltración y Escorrentía",
    badge: "Fase de Reinicio",
    descripcion: "Una vez depositada en el suelo, el agua fluye por pendientes topográficas superficiales alimentando cuencas fluviales, o bien se infiltra recargando mantos acuíferos subterráneos para finalmente volver al mar.",
    imagen: "ciclo_general.png",
    caption: "Distribución geológica hídrica antes del nuevo inicio."
  }
};

const datosCuriosos = [
  "¡La masa de agua en la Tierra se mantiene constante! El agua que consumes hoy pudo ser la misma que filtró un dinosaurio.",
  "El agua líquida posee una anomalía física única: se expande al congelarse, por ello el hielo flota en los lagos.",
  "Un solo árbol maduro de gran follaje puede transpirar más de 2000 litros de agua pura al aire en un día soleado.",
  "Únicamente el 3% del inventario hídrico global corresponde a agua dulce. La mayoría está congelada en los polos."
];

let etapasVisitadas = new Set(['evaporacion']);

/* ==========================================================================
   MANEJADORES DE EVENTOS PRINCIPALES
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  iniciarContadorSesion();

  const botonesNav = document.querySelectorAll(".nav-item");
  botonesNav.forEach(boton => {
    boton.addEventListener("click", (e) => {
      botonesNav.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      
      const etapaSeleccionada = e.target.getAttribute("data-etapa");
      cambiarPantallaEtapa(etapaSeleccionada);
    });
  });

  // Botón para rotar los datos curiosos
  document.getElementById("next-fact-btn").addEventListener("click", () => {
    const selectorAzar = Math.floor(Math.random() * datosCuriosos.length);
    document.getElementById("dinamic-fact").innerText = datosCuriosos[selectorAzar];
  });

  // Botón para reiniciar el video local
  document.getElementById("btn-restart-video").addEventListener("click", () => {
    const video = document.getElementById("local-educational-video");
    video.currentTime = 0;
    video.play();
  });
});

function cambiarPantallaEtapa(key) {
  const infoEtapa = etapasHidrologicas[key];
  if (!infoEtapa) return;

  const contenedor = document.getElementById("info-screen");
  contenedor.classList.remove("fade-in");
  void contenedor.offsetWidth; // Truco de reflow para reiniciar animación CSS
  contenedor.classList.add("fade-in");

  // Inyección de datos limpia
  document.getElementById("etapa-title").innerText = infoEtapa.titulo;
  document.getElementById("etapa-badge").innerText = infoEtapa.badge;
  document.getElementById("etapa-description").innerText = infoEtapa.descripcion;
  document.getElementById("main-graphic").src = infoEtapa.imagen;
  document.getElementById("main-graphic").alt = infoEtapa.titulo;
  document.getElementById("graphic-caption").innerText = infoEtapa.caption;

  // Actualizar contador de progreso
  etapasVisitadas.add(key);
  document.getElementById("explored-counter").innerText = `${etapasVisitadas.size}/4`;
}

// Lógica de la Trivia Interactiva
function checkAnswer(isCorrect, elementClicked) {
  const feedback = document.getElementById("quiz-feedback");
  feedback.classList.remove("hidden", "correct", "incorrect");

  const opciones = elementClicked.parentElement.querySelectorAll(".option-btn");
  opciones.forEach(btn => btn.style.pointerEvents = "none");

  if (isCorrect) {
    feedback.innerText = "¡Excelente! El Sol provee la energía térmica esencial.";
    feedback.classList.add("correct");
    elementClicked.style.backgroundColor = "rgba(16, 185, 129, 0.25)";
  } else {
    feedback.innerText = "Incorrecto. La radiación solar calienta la superficie.";
    feedback.classList.add("incorrect");
    elementClicked.style.backgroundColor = "rgba(244, 63, 94, 0.25)";
  }
}

// Contador de tiempo
function iniciarContadorSesion() {
  let segundosTotales = 0;
  setInterval(() => {
    segundosTotales++;
    const minutos = String(Math.floor(segundosTotales / 60)).padStart(2, '0');
    const segundos = String(segundosTotales % 60).padStart(2, '0');
    document.getElementById("session-timer").innerText = `${minutos}:${segundos}`;
  }, 1000);
}