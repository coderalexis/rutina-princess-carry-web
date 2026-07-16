const ROUTINE = [
  {
    key: "lunes",
    day: "Lunes",
    title: "Torso A",
    emphasis: "Pecho + jalón",
    kind: "torso",
    exercises: [
      { name: "Press de pecho", gym: "Press de pecho sentado", home: "Press banca o en piso con mancuernas", prescription: "4 × 6-10", guide: { gym: "press-pecho-maquina", home: "press-pecho-casa" } },
      { name: "Jalón vertical", gym: "Jalón al pecho en polea", home: "Pull-over con mancuerna, agarre vertical", prescription: "4 × 8-12", guide: { gym: "jalon-pecho", home: "pull-over" } },
      { name: "Remo", gym: "Remo sentado", home: "Remo a una mano con apoyo, agarre neutro", prescription: "3 × 8-12", guide: { gym: "remo-sentado", home: "remo-neutro" } },
      { name: "Elevación lateral", gym: "Elevación lateral en máquina", home: "Elevaciones laterales con mancuernas", prescription: "3 × 12-15", guide: { gym: "elevacion-lateral", home: "elevacion-lateral" } },
      { name: "Bíceps", gym: "Curl predicador", home: "Curl alternado con mancuernas", prescription: "3 × 10-15", guide: { gym: "curl-predicador", home: "curl-alternado" } },
      { name: "Tríceps", gym: "Jalón con cuerda en polea", home: "Extensión detrás de cabeza con mancuerna", prescription: "3 × 10-15", guide: { gym: "triceps-cuerda", home: "triceps-tras-nuca" } },
      { name: "Isometría de curl (codos a 90°)", gym: "Mancuernas o barra: sostener sin mover", home: "Con tus mancuernas", prescription: "2 × máx. 20-45 s", keyExercise: true, guide: { gym: "isometria-curl", home: "isometria-curl" } },
      { name: "Antebrazo (flexores)", gym: "Curl de muñeca con barra o mancuernas", home: "Curl de muñeca con mancuernas", prescription: "2 × 15-20", guide: { gym: "curl-muneca", home: "curl-muneca" } }
    ]
  },
  {
    key: "martes",
    day: "Martes",
    title: "Pierna A",
    emphasis: "Cuádriceps",
    kind: "pierna",
    exercises: [
      { name: "Prensa / sentadilla", gym: "Prensa inclinada", home: "Sentadilla goblet", prescription: "4 × 8-12", guide: { gym: "prensa-inclinada", home: "sentadilla-goblet" } },
      { name: "Cuádriceps", gym: "Extensión de cuádriceps", home: "Sentadilla búlgara", prescription: "3 × 10-15", guide: { gym: "extension-cuadriceps", home: "sentadilla-bulgara" } },
      { name: "Femoral", gym: "Curl femoral acostado", home: "Peso muerto rumano con mancuernas", prescription: "3 × 10-12", guide: { gym: "curl-femoral-acostado", home: "rdl-mancuernas" } },
      { name: "Glúteo", gym: "Hip thrust", home: "Puente de glúteo con mancuerna", prescription: "3 × 8-12", guide: { gym: "hip-thrust", home: "puente-gluteo" } },
      { name: "Pantorrilla", gym: "Elevación de gemelos de pie", home: "Elevación sosteniendo mancuerna", prescription: "4 × 12-20", guide: { gym: "pantorrilla", home: "pantorrilla" } }
    ]
  },
  {
    key: "jueves",
    day: "Jueves",
    title: "Torso B",
    emphasis: "Hombro + remo pesado",
    kind: "torso",
    exercises: [
      { name: "Press de hombro", gym: "Press militar sentado", home: "Press de hombro con mancuernas", prescription: "4 × 6-10", guide: { gym: "press-militar", home: "press-hombro-casa" } },
      { name: "Remo pesado", gym: "Remo Hammer o remo sentado", home: "Remo a una mano con apoyo, agarre supino", prescription: "4 × 8-12", guide: { gym: "remo-sentado", home: "remo-supino" } },
      { name: "Aperturas de pecho", gym: "Pec deck", home: "Aperturas en banco o piso con mancuernas", prescription: "3 × 10-15", guide: { gym: "pec-deck", home: "aperturas-casa" } },
      { name: "Hombro posterior", gym: "Pec deck inverso", home: "Pájaros con mancuernas, agarre neutro", prescription: "3 × 12-15", guide: { gym: "pec-deck-inverso", home: "pajaros" } },
      { name: "Bíceps", gym: "Curl en polea", home: "Curl martillo con mancuernas", prescription: "3 × 10-15", guide: { gym: "curl-polea", home: "curl-martillo" } },
      { name: "Tríceps", gym: "Extensión con barra en polea", home: "Rompecráneos con agarre neutro", prescription: "3 × 10-15", guide: { gym: "triceps-barra", home: "rompecraneos" } },
      { name: "Antebrazo (extensores)", gym: "Curl inverso con barra o mancuernas", home: "Curl inverso con mancuernas", prescription: "2 × 12-15", guide: { gym: "curl-inverso", home: "curl-inverso" } }
    ]
  },
  {
    key: "viernes",
    day: "Viernes",
    title: "Pierna B",
    emphasis: "Femoral + glúteo",
    kind: "pierna",
    exercises: [
      { name: "Peso muerto rumano", gym: "Barra o Smith", home: "RDL con mancuernas", prescription: "4 × 8-10", guide: { gym: "rdl-barra", home: "rdl-mancuernas" } },
      { name: "Prensa", gym: "Prensa con pies altos", home: "Desplantes con mancuernas", prescription: "3 × 10-12", guide: { gym: "prensa-inclinada", home: "desplantes" } },
      { name: "Femoral", gym: "Curl femoral sentado o acostado", home: "Puente a una pierna o curl nórdico asistido", prescription: "3 × 10-15", guide: { gym: "curl-femoral-sentado", home: "curl-nordico" } },
      { name: "Cuádriceps", gym: "Extensión de cuádriceps", home: "Zancadas con mancuernas", prescription: "3 × 12-15", guide: { gym: "extension-cuadriceps", home: "desplantes" } },
      { name: "Pantorrilla", gym: "Elevación de gemelos", home: "Elevación sosteniendo mancuerna", prescription: "4 × 15-20", guide: { gym: "pantorrilla", home: "pantorrilla" } },
      { name: "Zercher carry / hold", gym: "Barra en pliegue de codos: caminar 20-30 m o sostener", home: "Mancuerna pesada o mochila abrazada al pecho", prescription: "3 × 20-40 s", keyExercise: true, guide: { gym: "zercher", home: "zercher" } }
    ]
  }
];

const GUIDE = [
  { id: "press-pecho-maquina", category: "torso", name: "Press de pecho (máquina)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0577-T0yTjgW.gif", cue: "Manijas a la altura del pecho; no bloquees los codos." },
  { id: "press-pecho-casa", category: "torso", name: "Press de pecho (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0289-SpYC0Kp.gif", cue: "Codos a unos 45° del torso, no completamente abiertos." },
  { id: "jalon-pecho", category: "torso", name: "Jalón al pecho (polea)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2330-LEprlgG.gif", cue: "Barra al pecho, sin echar el torso hacia atrás." },
  { id: "pull-over", category: "torso", name: "Pull-over con mancuerna (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0375-9XjtHvS.gif", cue: "Codos semiflexionados y fijos; mantén la mancuerna vertical." },
  { id: "remo-sentado", category: "torso", name: "Remo sentado / Hammer", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1350-7I6LNUG.gif", cue: "Lunes moderado y limpio; jueves con más peso." },
  { id: "remo-neutro", category: "torso", name: "Remo a una mano, neutro (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0292-C0MA9bC.gif", cue: "Mano y rodilla apoyadas; tira hacia la cadera." },
  { id: "remo-supino", category: "torso", name: "Remo a una mano, supino (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2327-Nh3mvOO.gif", cue: "Codo pegado; llévalo hacia la cadera, no hacia el pecho." },
  { id: "press-militar", category: "torso", name: "Press militar (máquina)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0603-67n3r98.gif", cue: "Core apretado; no arquees la zona lumbar." },
  { id: "press-hombro-casa", category: "torso", name: "Press de hombro (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0405-znQUdHY.gif", cue: "Core apretado; no arquees la zona lumbar." },
  { id: "elevacion-lateral", category: "torso", name: "Elevación lateral", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0334-DsgkuIt.gif", cue: "Sube hasta la línea del hombro, no más." },
  { id: "pec-deck", category: "torso", name: "Pec deck / aperturas", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0596-v3xmPAR.gif", cue: "Codos a la altura del pecho; no fuerces el hombro." },
  { id: "aperturas-casa", category: "torso", name: "Aperturas con mancuernas (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0308-yz9nUhF.gif", cue: "Codos semiflexionados y fijos; no bajes de más." },
  { id: "pec-deck-inverso", category: "torso", name: "Pec deck inverso", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0602-myfUsKf.gif", cue: "Abre con los codos; no encojas el trapecio." },
  { id: "pajaros", category: "torso", name: "Pájaros con mancuernas (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0378-8DiFDVA.gif", cue: "Guía con el codo; gira el pulgar hacia arriba al subir." },
  { id: "curl-predicador", category: "torso", name: "Curl predicador", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0070-qOgPVf6.gif", cue: "No despegues el brazo del apoyo; baja controlado." },
  { id: "curl-polea", category: "torso", name: "Curl en polea", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0868-G08RZcQ.gif", cue: "Codos quietos al costado, sin balanceo." },
  { id: "curl-alternado", category: "torso", name: "Curl alternado (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0285-BU15nH4.gif", cue: "Codos quietos al costado, sin balanceo." },
  { id: "curl-martillo", category: "torso", name: "Curl martillo (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0313-slDvUAU.gif", cue: "Agarre neutro; fortalece braquiorradial y antebrazo." },
  { id: "triceps-cuerda", category: "torso", name: "Tríceps con cuerda", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0200-dU605di.gif", cue: "Codos pegados; solo se mueve el antebrazo." },
  { id: "triceps-barra", category: "torso", name: "Tríceps con barra en polea", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0201-3ZflifB.gif", cue: "Codos pegados; solo se mueve el antebrazo." },
  { id: "triceps-tras-nuca", category: "torso", name: "Tríceps tras nuca (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/2188-kont8Ut.gif", cue: "Codos apuntando al frente y quietos." },
  { id: "rompecraneos", category: "torso", name: "Rompecráneos (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0351-mpKZGWz.gif", cue: "Codos fijos apuntando arriba; baja hacia la frente." },
  { id: "curl-muneca", category: "torso", name: "Curl de muñeca (flexores)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1412-SJAA2IQ.gif", cue: "Antebrazo apoyado; solo mueve la muñeca." },
  { id: "curl-inverso", category: "torso", name: "Curl inverso (extensores)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0429-0IgNjSM.gif", cue: "Palmas hacia abajo; usa peso ligero y evita el balanceo." },

  { id: "prensa-inclinada", category: "pierna", name: "Prensa inclinada", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0739-10Z2DXU.gif", cue: "Cadera pegada al respaldo; detén el descenso antes del butt wink." },
  { id: "sentadilla-goblet", category: "pierna", name: "Sentadilla goblet (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1760-yn8yg1r.gif", cue: "Mancuerna al pecho, talones firmes y pecho arriba." },
  { id: "extension-cuadriceps", category: "pierna", name: "Extensión de cuádriceps", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0585-my33uHU.gif", cue: "Sin rebote; aprieta un segundo arriba." },
  { id: "sentadilla-bulgara", category: "pierna", name: "Sentadilla búlgara (casa)", type: "video", src: "https://www.youtube.com/results?search_query=sentadilla+bulgara+tecnica+correcta", cue: "El pie trasero solo apoya; comienza sin peso." },
  { id: "curl-femoral-acostado", category: "pierna", name: "Curl femoral acostado", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0586-17lJ1kr.gif", cue: "Cadera pegada al banco; baja controlado." },
  { id: "curl-femoral-sentado", category: "pierna", name: "Curl femoral sentado", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0599-Zg3XY7P.gif", cue: "Espalda pegada; no despegues los muslos." },
  { id: "rdl-barra", category: "pierna", name: "Peso muerto rumano con barra", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0085-wQ2c4XD.gif", cue: "Bisagra de cadera: glúteo atrás y espalda neutra." },
  { id: "rdl-mancuernas", category: "pierna", name: "RDL con mancuernas (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1459-rR0LJzx.gif", cue: "Bisagra de cadera; el peso roza la pierna." },
  { id: "hip-thrust", category: "pierna", name: "Hip thrust", type: "video", src: "https://www.youtube.com/results?search_query=hip+thrust+con+barra+tecnica+correcta", cue: "Banco bajo los omóplatos; aprieta el glúteo un segundo arriba." },
  { id: "puente-gluteo", category: "pierna", name: "Puente de glúteo (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/1409-qKBpF7I.gif", cue: "Empuja con los talones; no arquees la zona lumbar." },
  { id: "curl-nordico", category: "pierna", name: "Curl nórdico asistido (casa)", type: "video", src: "https://www.youtube.com/results?search_query=curl+nordico+asistido+principiantes", cue: "Baja lo más lento posible y ayúdate con las manos." },
  { id: "desplantes", category: "pierna", name: "Desplantes / zancadas (casa)", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0336-RRWFUcw.gif", cue: "Torso vertical; rodilla alineada con el pie." },
  { id: "pantorrilla", category: "pierna", name: "Pantorrilla de pie", type: "gif", src: "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/0605-ykUOVze.gif", cue: "Rango completo: estira abajo y aprieta arriba." },

  { id: "isometria-curl", category: "objetivo", name: "Isometría de curl a 90°", type: "video", src: "https://www.youtube.com/results?search_query=isometria+de+biceps+con+mancuernas+sostener", cue: "Curl martillo congelado a la mitad; codos pegados." },
  { id: "zercher", category: "objetivo", name: "Zercher carry / hold", type: "video", src: "https://www.youtube.com/results?search_query=zercher+carry+tecnica", cue: "Barra en el pliegue de los codos, pegada al pecho." },
  { id: "princess-carry", category: "objetivo", name: "Práctica del princess carry", type: "video", src: "https://www.youtube.com/results?search_query=princess+carry+lift+technique+tutorial", cue: "Levanta como un deadlift con abrazo, no como un curl gigante." }
];

const GUIDE_BY_ID = new Map(GUIDE.map((item) => [item.id, item]));
const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L18.6 12z"/></svg>';

const routineDays = document.querySelector("#routineDays");
const visualGuide = document.querySelector("#visualGuide");
const searchInput = document.querySelector("#exerciseSearch");
const noResults = document.querySelector("#noResults");
let environment = localStorage.getItem("princess-environment") || "gym";
let completed = new Set(JSON.parse(localStorage.getItem("princess-progress") || "[]"));
let guideCategory = "all";

function techniqueControl(exercise) {
  const item = exercise.guide ? GUIDE_BY_ID.get(exercise.guide[environment]) : null;
  if (!item) return "";
  if (item.type === "video") {
    return `<a class="technique technique--video" href="${item.src}" target="_blank" rel="noopener" aria-label="Ver video de técnica de ${exercise.name} en YouTube">
      ${PLAY_ICON}<span>Video</span>
    </a>`;
  }
  return `<button class="technique" type="button" data-open-media data-src="${item.src}" data-name="${item.name}" data-cue="${item.cue}" aria-label="Ver animación de técnica de ${exercise.name}">
    ${PLAY_ICON}<span>Ver</span>
  </button>`;
}

function renderRoutine() {
  routineDays.innerHTML = ROUTINE.map((day) => `
    <article class="day-card day-card--${day.kind}">
      <header class="day-card__header">
        <div>
          <h3>${day.day} — ${day.title}</h3>
          <p>Foco: ${day.emphasis}</p>
        </div>
        <span class="day-badge">${day.exercises.length} ejercicios</span>
      </header>
      <table class="exercise-table">
        <thead>
          <tr><th>Hecho</th><th>Ejercicio</th><th>${environment === "gym" ? "Máquina / equipo" : "Alternativa en casa"}</th><th>Series × reps</th><th>Técnica</th></tr>
        </thead>
        <tbody>
          ${day.exercises.map((exercise, index) => {
            const id = `${day.key}-${index}`;
            const checked = completed.has(id);
            const star = exercise.keyExercise ? '<span class="key-star" title="Ejercicio clave para el objetivo">★</span> ' : '';
            return `
              <tr class="${checked ? "is-complete" : ""} ${exercise.keyExercise ? "is-key-exercise" : ""}">
                <td>
                  <label class="check-control" aria-label="Marcar ${exercise.name} como completado">
                    <input type="checkbox" data-progress-id="${id}" ${checked ? "checked" : ""}>
                    <span aria-hidden="true"></span>
                  </label>
                </td>
                <td class="exercise-name">${star}${exercise.name}</td>
                <td class="exercise-variant">${exercise[environment]}</td>
                <td class="exercise-prescription">${exercise.prescription}</td>
                <td class="exercise-technique">${techniqueControl(exercise)}</td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </article>
  `).join("");

  routineDays.querySelectorAll("[data-open-media]").forEach((button) => {
    button.addEventListener("click", () => openMediaDialog(button.dataset));
  });

  routineDays.querySelectorAll("[data-progress-id]").forEach((input) => {
    input.addEventListener("change", (event) => {
      const id = event.currentTarget.dataset.progressId;
      event.currentTarget.checked ? completed.add(id) : completed.delete(id);
      localStorage.setItem("princess-progress", JSON.stringify([...completed]));
      event.currentTarget.closest("tr").classList.toggle("is-complete", event.currentTarget.checked);
      updateProgress();
    });
  });
  updateProgress();
}

function updateProgress() {
  const total = ROUTINE.reduce((sum, day) => sum + day.exercises.length, 0);
  const validIds = new Set(ROUTINE.flatMap((day) => day.exercises.map((_, index) => `${day.key}-${index}`)));
  completed = new Set([...completed].filter((id) => validIds.has(id)));
  const current = completed.size;
  const percent = Math.round((current / total) * 100);
  document.querySelector("#progressText").textContent = `${current} de ${total} ejercicios`;
  document.querySelector("#progressPercent").textContent = `${percent}%`;
  document.querySelector("#progressBar").style.width = `${percent}%`;
}

function categoryLabel(category) {
  return category === "torso" ? "Torso" : category === "pierna" ? "Pierna" : "Objetivo";
}

function renderGuide() {
  const normalized = searchInput.value.trim().toLocaleLowerCase("es");
  const matches = GUIDE.filter((item) => {
    const matchesCategory = guideCategory === "all" || item.category === guideCategory;
    const matchesSearch = `${item.name} ${item.cue}`.toLocaleLowerCase("es").includes(normalized);
    return matchesCategory && matchesSearch;
  });

  visualGuide.innerHTML = matches.map((item) => {
    const media = item.type === "gif"
      ? `<button class="visual-card__media" type="button" data-open-media data-src="${item.src}" data-name="${item.name}" data-cue="${item.cue}" aria-label="Ampliar animación de ${item.name}">
           <img src="${item.src}" alt="Animación de ${item.name}" loading="lazy" decoding="async">
         </button>`
      : `<div class="visual-card__media">
           <div class="video-placeholder">
             <a href="${item.src}" target="_blank" rel="noopener" aria-label="Buscar video de ${item.name} en YouTube">
               <span class="video-placeholder__icon" aria-hidden="true">▶</span>
               <strong>Abrir técnica en video</strong>
               <span>Resultado de búsqueda en YouTube</span>
             </a>
           </div>
         </div>`;
    return `
      <article class="visual-card">
        ${media}
        <div class="visual-card__body">
          <div class="visual-card__tags">
            <span class="visual-card__label">${item.type === "gif" ? "Animación" : "Video"}</span>
            <span class="visual-card__category visual-card__category--${item.category}">${categoryLabel(item.category)}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.cue}</p>
        </div>
      </article>`;
  }).join("");

  noResults.hidden = matches.length > 0;
  visualGuide.querySelectorAll("[data-open-media]").forEach((button) => {
    button.addEventListener("click", () => openMediaDialog(button.dataset));
  });
}

function openMediaDialog(data) {
  const dialog = document.querySelector("#mediaDialog");
  const image = document.querySelector("#mediaDialogImage");
  image.src = data.src;
  image.alt = `Animación de ${data.name}`;
  document.querySelector("#mediaDialogTitle").textContent = data.name;
  document.querySelector("#mediaDialogCue").textContent = data.cue;
  dialog.showModal();
}

document.querySelectorAll("[data-environment]").forEach((button) => {
  const active = button.dataset.environment === environment;
  button.classList.toggle("is-active", active);
  button.setAttribute("aria-pressed", String(active));
  button.addEventListener("click", () => {
    environment = button.dataset.environment;
    localStorage.setItem("princess-environment", environment);
    document.querySelectorAll("[data-environment]").forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderRoutine();
  });
});

document.querySelector("#resetProgress").addEventListener("click", () => {
  const accepted = confirm("¿Reiniciar todos los ejercicios marcados de esta semana?");
  if (!accepted) return;
  completed.clear();
  localStorage.removeItem("princess-progress");
  renderRoutine();
});

searchInput.addEventListener("input", renderGuide);
document.querySelectorAll("[data-guide-category]").forEach((button) => {
  button.addEventListener("click", () => {
    guideCategory = button.dataset.guideCategory;
    document.querySelectorAll("[data-guide-category]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderGuide();
  });
});

// Temporizador
const timerDialog = document.querySelector("#timerDialog");
const timerDisplay = document.querySelector("#timerDisplay");
const timerStart = document.querySelector("#timerStart");
let selectedSeconds = 120;
let remainingSeconds = selectedSeconds;
let timerId = null;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
}

function paintTimer() {
  timerDisplay.textContent = formatTime(remainingSeconds);
  document.title = timerId ? `${formatTime(remainingSeconds)} · Descanso` : "Rutina Torso/Pierna · Princess Carry";
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  timerStart.textContent = remainingSeconds === selectedSeconds ? "Iniciar" : "Continuar";
  paintTimer();
}

function startTimer() {
  if (timerId) {
    stopTimer();
    timerStart.textContent = "Continuar";
    return;
  }
  if (remainingSeconds <= 0) remainingSeconds = selectedSeconds;
  timerStart.textContent = "Pausar";
  timerId = setInterval(() => {
    remainingSeconds -= 1;
    paintTimer();
    if (remainingSeconds <= 0) {
      stopTimer();
      timerStart.textContent = "Repetir";
      if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
    }
  }, 1000);
}

document.querySelector("#openTimer").addEventListener("click", () => timerDialog.showModal());
timerStart.addEventListener("click", startTimer);
document.querySelector("#timerReset").addEventListener("click", () => {
  stopTimer();
  remainingSeconds = selectedSeconds;
  timerStart.textContent = "Iniciar";
  paintTimer();
});
document.querySelectorAll("[data-seconds]").forEach((button) => {
  button.addEventListener("click", () => {
    stopTimer();
    selectedSeconds = Number(button.dataset.seconds);
    remainingSeconds = selectedSeconds;
    document.querySelectorAll("[data-seconds]").forEach((item) => item.classList.toggle("is-active", item === button));
    timerStart.textContent = "Iniciar";
    paintTimer();
  });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

renderRoutine();
renderGuide();
paintTimer();
