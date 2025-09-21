// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  {text: "Flores Amarillas", time: 3},
  { text: "Él la estaba esperando con una flor amarilla", time: 17 },
  { text: "Ella lo estaba soñando con la luz en su pupila", time: 25 },
  { text: "Y el amarillo del sol iluminaba la esquina (la esquina)", time: 33 },
  { text: "Lo sentía tan cercano, lo sentía desde niña", time: 41 },
  { text: "Ella sabía que él sabía, que algún día pasaría", time: 47 },
  { text: "Where I'm now? I don't know why", time: 41 },
  { text: "Ella sabía que él sabía, que algún día pasaría", time: 47 },
  { text: "Que vendría a buscarla, con sus flores amarillas", time: 52 },
  { text: "No te apures no detengas, el instante del encuentro", time: 100 },
  { text: "Está dicho que es un hecho, no la pierdas no hay derecho", time: 104 },
  { text: "No te olvides, que la vida", time: 108 },
  { text: "Casi nunca está dormida", time: 111 },
  { text: "En ese bar tan desierto los esperaba el encuentro (el encuentro)", time: 134 },
  { text: "Ella llegó en limosina amarilla por supuesto", time: 141 },
  { text: "Él se acercó de repente y la miró tan de frente (de frente)", time: 150 },
  { text: "Toda una vida soñada y no pudo decir nada", time: 157 },
  { text: "Ella sabía que él sabía, que algún día pasaría", time: 203 },
  { text: "Que vendría a buscarla, con sus flores amarillas", time: 208 },
  { text: "No te apures no detengas, el instante del encuentro", time: 216 },
  { text: "Está dicho que es un hecho, no la pierdas no hay derecho", time: 220 },
  { text: "No te olvides, que la vida", time: 224 },
  { text: "Casi nunca está dormida", time: 228 },
  { text: "(Flores amarillas)", time: 240 },
  { text: "Ella sabía que él sabía, que algún día pasaría", time: 249 },
  { text: "Que vendría a buscarla, con sus flores amarillas", time: 254 },
  { text: "No te apures no detengas, el instante del encuentro", time: 302 },
  { text: "Está dicho que es un hecho, no la pierdas no hay derecho", time: 306 },
  { text: "No te olvides, que la vida", time: 310 },
  { text: "Casi nunca está dormida", time: 313 },
  { text: "Ella sabía que él sabía", time: 318 },
  { text: "Él sabía, ella sabia", time: 320 },
  { text: "Él sabía, ella sabía y se olvidaron, de sus flores amarillas", time: 325 },


];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);