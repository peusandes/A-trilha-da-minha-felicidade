/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   A TRILHA DA MINHA FELICIDADE · Pedro ♡ Bela
   --------------------------------------------------
   ☆ COMO EDITAR ☆
   Toda razão de amor, pergunta e alternativa tá no
   array SPOTS abaixo. Troque os textos marcados
   com [EDITE AQUI: ...] e pronto.
   A mensagem final longa tá no index.html, no
   parágrafo <p id="victoryMessage"> — tá marcada
   também com [EDITE AQUI — MENSAGEM FINAL LONGA: ...]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SPOTS — 10 razões, 10 desafios em múltipla escolha
   `correct` pode ser um número (único índice correto)
   ou uma array com vários índices aceitos.
   `successMessages` (opcional) dá mensagens diferentes
   pra cada opção correta.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const SPOTS = [
  {
    id: 1,
    photo: "assets/photos/spot-01.jpeg",
    label: "o primeiro beijo",
    reason: "Amo lembrar do nosso primeiro beijo. Foi ali, meio sem jeito, meio sem ar, que eu entendi que queria repetir esse momento todos os dias da minha vida. E desde então, cada beijo seu virou meu lugar favorito no mundo.",
    quiz: {
      question: "Onde foi o nosso primeiro beijo?",
      options: ["Na praia", "No carro", "No cinema"],
      correct: 1,
    },
  },
  {
    id: 2,
    photo: "assets/photos/spot-02.jpeg",
    label: "o nosso oficial",
    reason: "Amo o dia em que a gente virou 'a gente'. A partir dali, o meu ano passou a ter uma nova data especial — e eu não troco esse dia por nenhum outro do calendário.",
    quiz: {
      question: "Quando a gente começou a ficar sério?",
      options: ["31/12/2024", "01/01/2025", "14/02/2025"],
      correct: 0,
    },
  },
  {
    id: 3,
    photo: "assets/photos/spot-03.jpeg",
    label: "a primeira viagem",
    reason: "Amo dividir o mundo contigo. Nossa primeira viagem me ensinou que qualquer lugar vira especial quando você tá do meu lado — mas aquele lugar, em especial, vai ser sempre nosso.",
    quiz: {
      question: "Pra onde foi a nossa primeira viagem juntos?",
      options: ["Jericoacoara", "Porto de Galinhas", "Maragogi"],
      correct: 1,
    },
  },
  {
    id: 4,
    photo: "assets/photos/spot-04.jpeg",
    label: "o tamanho do amor",
    reason: "E sobre te amar: não existe número que dê conta. Mas se você tivesse que tentar medir de alguma forma...",
    quiz: {
      question: "De 0 a 10, o quanto eu te amo?",
      options: ["uns 7, tá ótimo", "10, no máximo", "infinito ♡"],
      correct: [1, 2],
      successMessages: {
        1: "10? não, meu amor… na verdade é infinito ♡ (mas eu aceito o seu 10)",
        2: "essa é a resposta certa ♡",
      },
    },
  },
  {
    id: 5,
    photo: "assets/photos/spot-05.jpeg",
    label: "quem ama mais",
    reason: "Amo essa nossa disputa boba de quem ama mais. Só que tem uma verdade que eu não consigo esconder — e acho que você também já sabe a resposta.",
    quiz: {
      question: "Quem dos dois ama mais?",
      options: ["A Bela", "O Peu", "Empate"],
      correct: 1,
    },
  },
  {
    id: 6,
    photo: "assets/photos/spot-06.jpeg",
    label: "quem dorme mais",
    reason: "Amo até o jeito que você finge que acorda cedo. A gente sabe a verdade — e eu amo cada minuto a mais que eu passo te olhando dormir.",
    quiz: {
      question: "E quem é que dorme mais?",
      options: ["A Bela", "O Peu", "Os dois igual"],
      correct: 1,
    },
  },
  {
    id: 7,
    photo: "assets/photos/spot-07.jpeg",
    label: "o para sempre",
    reason: "Amo saber de quem é a mão que eu quero segurar pelo resto da vida. Quando eu fecho os olhos e penso em futuro, só tem um rosto lá — e ele é o seu.",
    quiz: {
      question: "Quem vai casar com o Peu?",
      options: ["A vizinha", "Ninguém", "EU (a Bela) ♡"],
      correct: 2,
    },
  },
  {
    id: 8,
    photo: "assets/photos/spot-08.jpeg",
    label: "a comida favorita",
    reason: "Amo as nossas tradições bobas. Aquela comida que a gente sempre pede quando quer comemorar qualquer coisinha — até existir motivo virou desculpa.",
    quiz: {
      question: "Qual a comida favorita do Peu e da Bela juntos?",
      options: ["Pizza", "Japonês 🍣", "Hambúrguer"],
      correct: 1,
    },
  },
  {
    id: 9,
    photo: "assets/photos/spot-09.jpeg",
    label: "o primeiro encontro",
    reason: "Amo lembrar do nosso primeiro encontro de verdade. Coração batendo forte, eu tentando parecer tranquilo, você iluminando tudo sem nem perceber. Nesse dia, eu já sabia.",
    quiz: {
      question: "Qual foi o nosso verdadeiro primeiro encontro?",
      options: ["No shopping", "No cinema", "Num restaurante"],
      correct: 1,
    },
  },
  {
    id: 10,
    photo: "assets/photos/spot-10.jpeg",
    label: "a palavra",
    reason: "Amo que quando alguém me pergunta o que a gente é, só uma palavra dá conta de tudo. E, por acaso, é a maior palavra que existe.",
    quiz: {
      question: "Qual A PALAVRA que define a gente?",
      options: ["Amizade", "Sorte", "Amor"],
      correct: 2,
    },
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   STATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const STORAGE_KEY = "trilha_bela_state_v4";
const state = {
  currentSpot: 0,      // index of next spot to play
  completed: [],       // array of completed spot ids
  walking: false,
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentSpot: state.currentSpot,
      completed: state.completed,
    }));
  } catch (e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.currentSpot === "number") state.currentSpot = data.currentSpot;
    if (Array.isArray(data.completed)) state.completed = data.completed;
  } catch (e) {}
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DOM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const $ = (id) => document.getElementById(id);
const screenHero = $("screen-hero");
const screenMap = $("screen-map");
const screenVictory = $("screen-victory");
const startBtn = $("startBtn");
const mapSvg = $("mapSvg");
const trailPath = $("trailPath");
const spotsGroup = $("spotsGroup");
const pedroChar = $("pedroChar");
const modalBackdrop = $("modalBackdrop");
const modalCard = $("modalCard");
const modalClose = $("modalClose");
const modalPhoto = $("modalPhoto");
const modalKicker = $("modalKicker");
const modalTitle = $("modalTitle");
const modalReason = $("modalReason");
const modalQuestion = $("modalQuestion");
const modalOptions = $("modalOptions");
const modalFeedback = $("modalFeedback");
const progressHearts = $("progressHearts");
const hudCurrent = $("hudCurrent");
const hudChapter = $("hudChapter");
const confettiLayer = $("confettiLayer");
const mapReplay = $("mapReplay");
const victoryReplay = $("victoryReplay");
const flora = $("flora");

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   INIT · compute spot positions along SVG path
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
let pathLength = 0;
const spotPositions = [];

function computeSpotPositions() {
  pathLength = trailPath.getTotalLength();
  // Spots sit exactly where the sinuous trail crosses the center (x=500).
  // Last spot (10) stops before the castle — the character then walks
  // through a straight extension of the trail down to the castle.
  spotPositions.length = 0;
  const centerYs = [140, 340, 560, 780, 1000, 1220, 1440, 1660, 1880, 2060];
  for (let i = 0; i < SPOTS.length; i++) {
    spotPositions.push({ x: 500, y: centerYs[i], t: i / (SPOTS.length - 1) });
  }
}

const SVG_NS = "http://www.w3.org/2000/svg";
const XLINK_NS = "http://www.w3.org/1999/xlink";

function svgEl(name, attrs = {}) {
  const el = document.createElementNS(SVG_NS, name);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") el.setAttribute("class", v);
    else el.setAttribute(k, v);
  }
  return el;
}

function renderSpots() {
  spotsGroup.innerHTML = "";
  // Ensure top-level defs has a clipPath for each spot
  const topDefs = mapSvg.querySelector("defs");
  topDefs.querySelectorAll("[id^='clip-spot-']").forEach(e => e.remove());
  topDefs.querySelectorAll("[id^='pat-spot-']").forEach(e => e.remove());

  SPOTS.forEach((spot, i) => {
    const { x, y } = spotPositions[i];

    // Pattern with the photo — filled into a circle (most reliable cross-browser)
    const pattern = svgEl("pattern", {
      id: `pat-spot-${i}`,
      patternUnits: "userSpaceOnUse",
      x: x - 48,
      y: y - 48,
      width: 96,
      height: 96,
    });
    const img = svgEl("image", {
      x: 0, y: 0,
      width: 96, height: 96,
      preserveAspectRatio: "xMidYMid slice",
    });
    img.setAttributeNS(XLINK_NS, "xlink:href", spot.photo);
    img.setAttribute("href", spot.photo);
    pattern.appendChild(img);
    topDefs.appendChild(pattern);

    const g = svgEl("g", {
      class: "spot locked",
      transform: `translate(${x} ${y})`,
    });
    g.dataset.index = i;

    // outer ring
    g.appendChild(svgEl("circle", { class: "spot-ring", cx: 0, cy: 0, r: 48 }));
    // photo filled circle
    g.appendChild(svgEl("circle", {
      class: "spot-photo",
      cx: 0, cy: 0, r: 44,
      fill: `url(#pat-spot-${i})`,
    }));
    // number badge
    const badgeGroup = svgEl("g", { transform: "translate(36 -36)" });
    badgeGroup.appendChild(svgEl("circle", { class: "spot-num-badge", cx: 0, cy: 0, r: 17 }));
    const numText = svgEl("text", { class: "spot-num-text", x: 0, y: 1 });
    numText.textContent = spot.id;
    badgeGroup.appendChild(numText);
    g.appendChild(badgeGroup);
    // label
    const label = svgEl("text", { class: "spot-label", x: 0, y: 78 });
    label.textContent = spot.label;
    g.appendChild(label);
    // done heart
    g.appendChild(svgEl("path", {
      class: "done-heart",
      d: "M 0 -60 C -8 -72, -22 -68, -22 -56 C -22 -44, -6 -34, 0 -28 C 6 -34, 22 -44, 22 -56 C 22 -68, 8 -72, 0 -60 Z",
    }));

    g.addEventListener("click", () => onSpotClick(i));
    spotsGroup.appendChild(g);
  });
}

function renderFlora() {
  // Sprinkle decorative flowers and clouds around the trail
  const decorations = [];
  const viewW = 1000;
  const viewH = 2400;
  const seed = 12345;
  let rand = mulberry32(seed);

  for (let i = 0; i < 60; i++) {
    const x = rand() * viewW;
    const y = 80 + rand() * (viewH - 160);
    // skip anything too near the path center line at same y (approximation)
    const centerDist = Math.abs(x - 500);
    if (centerDist < 120 + 80 * Math.sin(y / 300)) continue;

    const type = rand();
    if (type < 0.5) {
      // flower
      const r = 6 + rand() * 6;
      const petalColor = ["#f2b3c2", "#e9b44c", "#fff0d6", "#c05d6b"][Math.floor(rand() * 4)];
      decorations.push(`
        <g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">
          <circle cx="-${r}" cy="-${r*0.3}" r="${r*0.7}" fill="${petalColor}" opacity="0.75"/>
          <circle cx="${r}" cy="-${r*0.3}" r="${r*0.7}" fill="${petalColor}" opacity="0.75"/>
          <circle cx="-${r*0.3}" cy="${r}" r="${r*0.7}" fill="${petalColor}" opacity="0.75"/>
          <circle cx="${r*0.3}" cy="${r}" r="${r*0.7}" fill="${petalColor}" opacity="0.75"/>
          <circle cx="0" cy="0" r="${r*0.5}" fill="#e9b44c"/>
        </g>
      `);
    } else if (type < 0.78) {
      // tree/bush
      const s = 18 + rand() * 14;
      decorations.push(`
        <g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">
          <ellipse cx="0" cy="${s*0.3}" rx="${s*0.7}" ry="${s*0.25}" fill="#3d2b2b" opacity="0.15"/>
          <circle cx="-${s*0.3}" cy="-${s*0.2}" r="${s*0.5}" fill="#88a87a"/>
          <circle cx="${s*0.3}" cy="-${s*0.2}" r="${s*0.5}" fill="#88a87a"/>
          <circle cx="0" cy="-${s*0.5}" r="${s*0.5}" fill="#9bbd8b"/>
        </g>
      `);
    } else {
      // star sparkle
      const s = 3 + rand() * 3;
      decorations.push(`
        <path transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"
              d="M 0 -${s*2} L ${s*0.5} -${s*0.5} L ${s*2} 0 L ${s*0.5} ${s*0.5} L 0 ${s*2} L -${s*0.5} ${s*0.5} L -${s*2} 0 L -${s*0.5} -${s*0.5} Z"
              fill="#e9b44c" opacity="0.6"/>
      `);
    }
  }
  flora.innerHTML = decorations.join("");
}

function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function renderProgress() {
  progressHearts.innerHTML = "";
  SPOTS.forEach((_, i) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    if (state.completed.includes(SPOTS[i].id)) s.classList.add("done");
    s.innerHTML = `<path d="M12 21s-8-5.6-8-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-8 12-8 12z"/>`;
    progressHearts.appendChild(s);
  });
}

function updateHud() {
  const cur = Math.min(state.currentSpot + 1, SPOTS.length);
  hudCurrent.textContent = cur;
  hudChapter.textContent = toRoman(cur);
  renderProgress();
}

function toRoman(n) {
  const map = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  return map[n] || n;
}

function refreshSpotsVisual() {
  [...spotsGroup.querySelectorAll(".spot")].forEach((g, i) => {
    g.classList.remove("locked", "current", "done");
    if (state.completed.includes(SPOTS[i].id)) g.classList.add("done");
    else if (i === state.currentSpot) g.classList.add("current");
    else g.classList.add("locked");
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   CHARACTER MOVEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function placeCharAt(x, y) {
  pedroChar.setAttribute("transform", `translate(${x} ${y})`);
}

function snapCharToSpot(i) {
  if (i >= SPOTS.length) {
    // at castle gate
    placeCharAt(500, 2340);
    return;
  }
  const pos = spotPositions[i];
  placeCharAt(pos.x, pos.y);
}

function getSvgMetrics() {
  // bounding box of the SVG on the page (stable for a single frame)
  const rect = mapSvg.getBoundingClientRect();
  return {
    svgPageTop: rect.top + window.scrollY,
    svgPageLeft: rect.left + window.scrollX,
    scale: rect.width / 1000, // viewBox width is 1000
  };
}

function walkTo(targetIndex, onDone) {
  if (state.walking) return;
  state.walking = true;
  pedroChar.classList.add("walking");

  // Straight-line movement between spots — ignore the trail's sinuous shape.
  const fromIdx = Math.max(0, state.currentSpot - 1);
  const start = spotPositions[fromIdx];
  const end = targetIndex >= SPOTS.length
    ? { x: 500, y: 2340 } // just in front of the castle gate
    : spotPositions[targetIndex];

  const duration = 2200;
  const startTime = performance.now();
  // smooth ease in/out cubic
  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

  function animate(now) {
    const elapsed = now - startTime;
    const k = Math.min(1, elapsed / duration);
    const eased = ease(k);

    const x = start.x + (end.x - start.x) * eased;
    const y = start.y + (end.y - start.y) * eased;
    placeCharAt(x, y);

    // Camera follow: keep character centered in the viewport
    const metrics = getSvgMetrics();
    const charPageY = metrics.svgPageTop + y * metrics.scale;
    const desiredScroll = charPageY - window.innerHeight * 0.5;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, Math.max(0, Math.min(maxScroll, desiredScroll)));

    if (k < 1) {
      requestAnimationFrame(animate);
    } else {
      state.walking = false;
      pedroChar.classList.remove("walking");
      if (onDone) onDone();
    }
  }
  requestAnimationFrame(animate);
}

function scrollToSpot(i) {
  const targetEl = spotsGroup.querySelectorAll(".spot")[i];
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const absY = window.scrollY + rect.top - window.innerHeight * 0.5;
  window.scrollTo({ top: Math.max(0, absY), behavior: "smooth" });
}

function scrollToCastle() {
  const castle = $("castleGroup");
  const rect = castle.getBoundingClientRect();
  const absY = window.scrollY + rect.top - window.innerHeight * 0.4;
  window.scrollTo({ top: Math.max(0, absY), behavior: "smooth" });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SPOT CLICK · MODAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function onSpotClick(i) {
  // only the current spot is interactive
  if (i !== state.currentSpot) return;
  openModal(i);
}

function openModal(i) {
  const spot = SPOTS[i];
  modalPhoto.src = spot.photo;
  modalPhoto.alt = `Foto do spot ${spot.id}`;
  modalKicker.textContent = `razão nº ${String(spot.id).padStart(2, "0")}`;
  modalTitle.textContent = "porque eu te amo";
  modalReason.textContent = spot.reason;
  modalQuestion.textContent = spot.quiz.question;
  modalFeedback.textContent = "";
  modalFeedback.classList.remove("correct");

  modalOptions.innerHTML = "";
  spot.quiz.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.innerHTML = `<span class="option-btn__letter">${String.fromCharCode(65 + idx)}</span><span class="option-btn__text">${opt}</span>`;
    btn.addEventListener("click", () => onAnswer(i, idx, btn));
    modalOptions.appendChild(btn);
  });

  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

function isCorrectOption(quiz, idx) {
  if (Array.isArray(quiz.correct)) return quiz.correct.includes(idx);
  return idx === quiz.correct;
}

function onAnswer(spotIndex, optionIndex, btn) {
  const spot = SPOTS[spotIndex];
  const correct = isCorrectOption(spot.quiz, optionIndex);

  if (correct) {
    btn.classList.add("correct");
    const customMsg = spot.quiz.successMessages && spot.quiz.successMessages[optionIndex];
    modalFeedback.textContent = customMsg || "acertou, meu amor ♡";
    modalFeedback.classList.add("correct");
    [...modalOptions.querySelectorAll("button")].forEach(b => b.disabled = true);

    burstConfetti();

    const delay = customMsg ? 2000 : 900;
    setTimeout(() => {
      state.completed.push(spot.id);
      state.currentSpot = spotIndex + 1;
      saveState();
      refreshSpotsVisual();
      updateHud();
      closeModal();

      setTimeout(() => {
        if (state.currentSpot >= SPOTS.length) {
          walkTo(SPOTS.length, () => {
            setTimeout(() => showVictory(), 800);
          });
        } else {
          walkTo(state.currentSpot);
        }
      }, 250);
    }, delay);
  } else {
    btn.classList.add("wrong");
    modalFeedback.textContent = "quase! tenta de novo, meu amor 💕";
    modalFeedback.classList.remove("correct");
    modalCard.classList.remove("shake");
    void modalCard.offsetWidth;
    modalCard.classList.add("shake");
    setTimeout(() => btn.classList.remove("wrong"), 800);
  }
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   CONFETTI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function burstConfetti(count = 34) {
  const colors = ["#c05d6b", "#e9b44c", "#88a87a", "#f2b3c2", "#8f3a48"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "confetti-heart";
    const startX = window.innerWidth / 2 + (Math.random() - 0.5) * 200;
    const startY = window.innerHeight / 2 + (Math.random() - 0.5) * 100;
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    el.style.setProperty("--tx", `${(Math.random() - 0.5) * 500}px`);
    el.style.setProperty("--ty", `${300 + Math.random() * 350}px`);
    el.style.setProperty("--tr", `${(Math.random() - 0.5) * 900}deg`);
    el.style.animationDelay = `${Math.random() * 250}ms`;
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="${colors[i % colors.length]}"><path d="M12 21s-8-5.6-8-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-8 12-8 12z"/></svg>`;
    confettiLayer.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SCREEN TRANSITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function showScreen(name) {
  [screenHero, screenMap, screenVictory].forEach(s => {
    s.classList.remove("active");
    s.setAttribute("aria-hidden", "true");
  });
  const map = { hero: screenHero, map: screenMap, victory: screenVictory };
  const el = map[name];
  if (el) {
    el.classList.add("active");
    el.setAttribute("aria-hidden", "false");
  }
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function startGame() {
  showScreen("map");
  // recompute positions after screen is visible (layout)
  setTimeout(() => {
    computeSpotPositions();
    renderSpots();
    refreshSpotsVisual();
    updateHud();
    if (state.currentSpot >= SPOTS.length) {
      snapCharToSpot(SPOTS.length);
    } else {
      snapCharToSpot(state.currentSpot);
    }
    // scroll to current spot after a beat
    setTimeout(() => scrollToSpot(state.currentSpot), 450);
  }, 60);
}

function showVictory() {
  showScreen("victory");
  // extra confetti celebration
  burstConfetti(60);
  setTimeout(() => burstConfetti(40), 500);
  setTimeout(() => burstConfetti(40), 1100);
}

function resetGame() {
  state.currentSpot = 0;
  state.completed = [];
  state.walking = false;
  saveState();
  startGame();
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   WIRE UP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
startBtn.addEventListener("click", () => {
  loadState();
  startGame();
});

mapReplay.addEventListener("click", () => {
  if (confirm("Reiniciar a trilha do começo?")) resetGame();
});

victoryReplay.addEventListener("click", () => {
  resetGame();
});

// Pre-render flora once SVG is ready
window.addEventListener("load", () => {
  renderFlora();
});

// Recompute on resize (SVG uses fixed viewBox so positions stay, but re-render spots in case)
window.addEventListener("resize", () => {
  if (screenMap.classList.contains("active")) {
    // viewBox is fixed — nothing to recompute
  }
});
