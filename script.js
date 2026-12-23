const ALL_WORDS = [
  // Animaux
  { word: "CHAT",        emoji: "🐱", cat: "animal" },
  { word: "CHIEN",       emoji: "🐶", cat: "animal" },
  { word: "LAPIN",       emoji: "🐰", cat: "animal" },
  { word: "CANARD",      emoji: "🦆", cat: "animal" },
  { word: "VACHE",       emoji: "🐄", cat: "animal" },
  { word: "COCHON",      emoji: "🐷", cat: "animal" },
  { word: "CHEVAL",      emoji: "🐴", cat: "animal" },
  { word: "OISEAU",      emoji: "🐦", cat: "animal" },
  { word: "GRENOUILLE",  emoji: "🐸", cat: "animal" },
  { word: "LION",        emoji: "🦁", cat: "animal" },
  { word: "ÉLÉPHANT",    emoji: "🐘", cat: "animal" },
  { word: "SINGE",       emoji: "🐵", cat: "animal" },
  { word: "OURS",        emoji: "🐻", cat: "animal" },
  { word: "RENARD",      emoji: "🦊", cat: "animal" },
  { word: "TORTUE",      emoji: "🐢", cat: "animal" },
  // Fruits
  { word: "POMME",       emoji: "🍎", cat: "fruit" },
  { word: "BANANE",      emoji: "🍌", cat: "fruit" },
  { word: "FRAISE",      emoji: "🍓", cat: "fruit" },
  { word: "ORANGE",      emoji: "🍊", cat: "fruit" },
  { word: "RAISIN",      emoji: "🍇", cat: "fruit" },
  { word: "CERISE",      emoji: "🍒", cat: "fruit" },
  { word: "CITRON",      emoji: "🍋", cat: "fruit" },
  { word: "PASTÈQUE",    emoji: "🍉", cat: "fruit" },
  { word: "ANANAS",      emoji: "🍍", cat: "fruit" },
  { word: "POIRE",       emoji: "🍐", cat: "fruit" },
  // Nature
  { word: "SOLEIL",      emoji: "☀️",  cat: "nature" },
  { word: "LUNE",        emoji: "🌙",  cat: "nature" },
  { word: "ÉTOILE",      emoji: "⭐",  cat: "nature" },
  { word: "FLEUR",       emoji: "🌸",  cat: "nature" },
  { word: "ARBRE",       emoji: "🌳",  cat: "nature" },
  { word: "ARC-EN-CIEL", emoji: "🌈",  cat: "nature" },
  { word: "NUAGE",       emoji: "☁️",  cat: "nature" },
  // Transport
  { word: "VOITURE",     emoji: "🚗",  cat: "transport" },
  { word: "VÉLO",        emoji: "🚲",  cat: "transport" },
  { word: "BATEAU",      emoji: "⛵",  cat: "transport" },
  { word: "AVION",       emoji: "✈️",  cat: "transport" },
  { word: "TRAIN",       emoji: "🚂",  cat: "transport" },
  { word: "FUSÉE",       emoji: "🚀",  cat: "transport" },
  // Alimentation
  { word: "PIZZA",       emoji: "🍕",  cat: "aliment" },
  { word: "GÂTEAU",      emoji: "🎂",  cat: "aliment" },
  { word: "PAIN",        emoji: "🍞",  cat: "aliment" },
  { word: "LAIT",        emoji: "🥛",  cat: "aliment" },
  { word: "ŒUFS",        emoji: "🥚",  cat: "aliment" },
  // Divers
  { word: "MAISON",      emoji: "🏠",  cat: "lieu" },
  { word: "ÉCOLE",       emoji: "🏫",  cat: "lieu" },
  { word: "BALLON",      emoji: "🎈",  cat: "jeu" },
  { word: "LIVRE",       emoji: "📚",  cat: "école" },
  { word: "CRAYON",      emoji: "✏️",  cat: "école" },
  { word: "CŒUR",        emoji: "❤️",  cat: "divers" },
];

let queue = [];
let current = null;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getDistractors(item, count) {
  const same = ALL_WORDS.filter(w => w.cat === item.cat && w.word !== item.word);
  const other = ALL_WORDS.filter(w => w.cat !== item.cat && w.word !== item.word);
  const pool = shuffle([...same, ...other]);
  return pool.slice(0, count);
}

function startGame() {
  queue = shuffle(ALL_WORDS);
  document.getElementById('end-screen').classList.remove('visible');
  document.getElementById('app').classList.remove('ended');
  nextQuestion();
}

function nextQuestion() {
  if (queue.length === 0) {
    showEnd();
    return;
  }
  current = queue.shift();

  const total = ALL_WORDS.length;
  const done = total - queue.length;
  document.getElementById('progress').textContent = `${done} / ${total}`;
  document.getElementById('word').textContent = current.word;

  const distractors = getDistractors(current, 3);
  const options = shuffle([current, ...distractors]);

  const choicesEl = document.getElementById('choices');
  choicesEl.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = opt.emoji;
    btn.setAttribute('aria-label', opt.word);
    btn.addEventListener('click', () => handleChoice(btn, opt.word === current.word));
    choicesEl.appendChild(btn);
  });
}

function handleChoice(btn, isCorrect) {
  document.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);

  const fb = document.getElementById('feedback');
  const fbIcon = document.getElementById('feedback-icon');
  const cdEl = document.getElementById('countdown');

  if (isCorrect) {
    btn.classList.add('correct');
    fbIcon.textContent = '✅';
    cdEl.textContent = '';
    fb.className = 'show correct-bg';
    setTimeout(() => {
      fb.className = '';
      nextQuestion();
    }, 1200);
  } else {
    btn.classList.add('wrong');
    fbIcon.textContent = '❌';
    fb.className = 'show wrong-bg';

    let remaining = 3;
    cdEl.textContent = remaining;

    const tick = setInterval(() => {
      remaining--;
      if (remaining > 0) {
        cdEl.textContent = remaining;
      } else {
        clearInterval(tick);
        fb.className = '';
        cdEl.textContent = '';
        btn.classList.remove('wrong');
        document.querySelectorAll('.choice-btn').forEach(b => b.disabled = false);
      }
    }, 1000);
  }
}

function showEnd() {
  document.getElementById('app').classList.add('ended');
  document.getElementById('end-screen').classList.add('visible');
}

startGame();
