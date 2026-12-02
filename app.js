const VOCABULARY = [
  { de: "der Apfel", fr: "la pomme" },
  { de: "das Haus", fr: "la maison" },
  { de: "das Buch", fr: "le livre" },
  { de: "die Katze", fr: "le chat" },
  { de: "der Hund", fr: "le chien" },
  { de: "das Wasser", fr: "l'eau" },
  { de: "die Sonne", fr: "le soleil" },
  { de: "der Tisch", fr: "la table" },
  { de: "das Auto", fr: "la voiture" },
  { de: "die Schule", fr: "l'école" },
  { de: "der Freund", fr: "l'ami" },
  { de: "die Stadt", fr: "la ville" },
  { de: "das Brot", fr: "le pain" },
  { de: "die Milch", fr: "le lait" },
  { de: "der Baum", fr: "l'arbre" },
  { de: "das Fenster", fr: "la fenêtre" },
  { de: "die Tür", fr: "la porte" },
  { de: "der Stuhl", fr: "la chaise" },
  { de: "das Kind", fr: "l'enfant" },
  { de: "die Frau", fr: "la femme" },
  { de: "der Mann", fr: "l'homme" },
  { de: "das Essen", fr: "la nourriture" },
  { de: "die Arbeit", fr: "le travail" },
  { de: "der Regen", fr: "la pluie" },
  { de: "die Nacht", fr: "la nuit" },
  { de: "der Morgen", fr: "le matin" },
  { de: "das Meer", fr: "la mer" },
  { de: "die Blume", fr: "la fleur" },
  { de: "der Vogel", fr: "l'oiseau" },
  { de: "das Pferd", fr: "le cheval" },
  { de: "die Uhr", fr: "l'horloge" },
  { de: "das Geld", fr: "l'argent" },
  { de: "der Weg", fr: "le chemin" },
  { de: "die Frage", fr: "la question" },
  { de: "die Antwort", fr: "la réponse" },
  { de: "das Zimmer", fr: "la chambre" },
  { de: "der Schlüssel", fr: "la clé" },
  { de: "die Brille", fr: "les lunettes" },
  { de: "das Hemd", fr: "la chemise" },
  { de: "der Schuh", fr: "la chaussure" }
];

const QUESTIONS_PER_TEST = 10;
const CHOICES_PER_QUESTION = 4;

let quiz = [];
let currentIndex = 0;
let score = 0;
let mistakes = [];
let locked = false;

const $ = (id) => document.getElementById(id);

function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuiz() {
  const words = shuffle(VOCABULARY).slice(0, QUESTIONS_PER_TEST);
  quiz = words.map((word) => {
    const distractors = shuffle(
      VOCABULARY.filter((v) => v.fr !== word.fr)
    ).slice(0, CHOICES_PER_QUESTION - 1);
    return {
      word,
      options: shuffle([word, ...distractors])
    };
  });
}

function showScreen(name) {
  ["screen-start", "screen-quiz", "screen-result"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== name);
  });
}

function startTest() {
  buildQuiz();
  currentIndex = 0;
  score = 0;
  mistakes = [];
  showScreen("screen-quiz");
  showQuestion();
}

function showQuestion() {
  locked = false;
  const item = quiz[currentIndex];
  $("progress").textContent = `Question ${currentIndex + 1} / ${quiz.length}`;
  $("score-live").textContent = `Score : ${score}`;
  $("question-word").textContent = item.word.de;
  $("feedback").textContent = "";
  $("feedback").className = "";
  $("btn-next").classList.add("hidden");

  const container = $("answers");
  container.innerHTML = "";
  item.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option.fr;
    btn.dataset.fr = option.fr;
    btn.addEventListener("click", () => answer(btn, option));
    container.appendChild(btn);
  });
}

function answer(btn, option) {
  if (locked) return;
  locked = true;

  const item = quiz[currentIndex];
  const buttons = Array.from($("answers").children);
  buttons.forEach((b) => (b.disabled = true));

  const correct = option.fr === item.word.fr;
  if (correct) {
    score++;
    btn.classList.add("correct");
    $("feedback").textContent = "Correct !";
    $("feedback").className = "good";
  } else {
    btn.classList.add("wrong");
    mistakes.push(item.word);
    const rightBtn = buttons.find((b) => b.dataset.fr === item.word.fr);
    rightBtn.classList.add("correct");
    $("feedback").textContent = `Faux — la bonne réponse était « ${item.word.fr} ».`;
    $("feedback").className = "bad";
  }

  $("score-live").textContent = `Score : ${score}`;

  if (currentIndex < quiz.length - 1) {
    $("btn-next").textContent = "Question suivante →";
    $("btn-next").classList.remove("hidden");
  } else {
    $("btn-next").textContent = "Voir le résultat →";
    $("btn-next").classList.remove("hidden");
  }
}

function next() {
  if (currentIndex < quiz.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showScreen("screen-result");
  const pct = Math.round((score / quiz.length) * 100);
  $("final-score").textContent = `${score} / ${quiz.length} (${pct} %)`;

  let comment;
  if (pct === 100) comment = "Parfait !";
  else if (pct >= 70) comment = "Très bien !";
  else if (pct >= 40) comment = "Pas mal, continue.";
  else comment = "Il faut réviser un peu.";

  $("final-comment").textContent = comment;

  const reviewList = $("review-list");
  const reviewTitle = $("review-title");
  reviewList.innerHTML = "";
  if (mistakes.length === 0) {
    reviewTitle.classList.add("hidden");
  } else {
    reviewTitle.classList.remove("hidden");
    mistakes.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = `${word.de} — ${word.fr}`;
      reviewList.appendChild(li);
    });
  }
}

$("btn-start").addEventListener("click", startTest);
$("btn-restart").addEventListener("click", startTest);
$("btn-next").addEventListener("click", next);

$("word-count-info").textContent = `Base actuelle : ${VOCABULARY.length} mots.`;
