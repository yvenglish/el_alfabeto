const alphabet = [
  ["A", "a"], ["B", "be"], ["C", "ce"], ["D", "de"], ["E", "e"],
  ["F", "efe"], ["G", "ge"], ["H", "hache"], ["I", "i"], ["J", "jota"],
  ["K", "ka"], ["L", "ele"], ["M", "eme"], ["N", "ene"], ["Ñ", "eñe"],
  ["O", "o"], ["P", "pe"], ["Q", "cu"], ["R", "erre"], ["S", "ese"],
  ["T", "te"], ["U", "u"], ["V", "uve"], ["W", "uve doble"], ["X", "equis"],
  ["Y", "ye"], ["Z", "zeta"]
];

const grid = document.getElementById("alphabetGrid");

alphabet.forEach(([letter, name]) => {
  const card = document.createElement("div");
  card.className = "letter-card";
  card.innerHTML = `
    <span class="letter-symbol">${letter}</span>
    <span class="letter-name">se lee <strong>${name}</strong></span>
    <button class="audio-button" type="button" data-name="${name}" aria-label="Escuchar la letra ${letter}">▶</button>
  `;
  grid.appendChild(card);
});

function getSpanishVoice() {
  const voices = window.speechSynthesis.getVoices();
  return voices.find(voice => voice.lang.toLowerCase() === "es-es")
    || voices.find(voice => voice.lang.toLowerCase().startsWith("es"))
    || null;
}

function speak(button) {
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no ofrece síntesis de voz. Prueba con Chrome, Edge o Safari.");
    return;
  }

  window.speechSynthesis.cancel();
  document.querySelectorAll(".audio-button").forEach(item => item.classList.remove("is-speaking"));

  const utterance = new SpeechSynthesisUtterance(button.dataset.name);
  utterance.lang = "es-ES";
  utterance.rate = 0.78;
  utterance.pitch = 1;
  const voice = getSpanishVoice();
  if (voice) utterance.voice = voice;

  button.classList.add("is-speaking");
  utterance.onend = () => button.classList.remove("is-speaking");
  utterance.onerror = () => button.classList.remove("is-speaking");
  window.speechSynthesis.speak(utterance);
}

grid.addEventListener("click", event => {
  const button = event.target.closest(".audio-button");
  if (button) speak(button);
});

window.speechSynthesis?.getVoices();
