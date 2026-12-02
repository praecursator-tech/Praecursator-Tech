const QUESTIONS_PER_TEST = 10;
const CHOICES_PER_QUESTION = 4;
const STORAGE_KEY = "vokabel_stats_v1";
const FAM_LABELS = {
  subst: "Substantifs",
  verb: "Verbes",
  adj: "Adjectifs",
  adv: "Adverbes",
  expr: "Expressions"
};

let stats = loadStats();
let selectedBase = null;
let reverse = false;
let quiz = [];
let currentIndex = 0;
let score = 0;
let sticksGained = 0;
let mistakes = [];
let locked = false;

const $ = (id) => document.getElementById(id);

function loadStats() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch (e) { return {}; }
}

function saveStats() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stats)); } catch (e) {}
}

function sticksOf(word) {
  return (stats[selectedBase.id] && stats[selectedBase.id][word.de]) || 0;
}

function statusOf(n) {
  return n >= 5 ? "gelernt" : n >= 3 ? "wiederholen" : "neu";
}

function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function populateSelect(select, entries) {
  select.innerHTML = "";
  entries.forEach(([value, label]) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label;
    select.appendChild(opt);
  });
  select.value = entries[0][0];
}

function initBaseSelect() {
  const select = $("base-select");
  populateSelect(select, BASES.map((b) => [b.id, `${b.name} (${b.words.length} mots)`]));
  select.addEventListener("change", () => {
    selectedBase = BASES.find((b) => b.id === select.value);
    refreshFilters();
  });
  $("dir-select").addEventListener("change", refreshPoolInfo);
  $("fam-select").addEventListener("change", () => {
    refreshCatSelect();
    refreshPoolInfo();
  });
  $("cat-select").addEventListener("change", refreshPoolInfo);
  $("status-select").addEventListener("change", refreshPoolInfo);
  $("btn-start").addEventListener("click", startTest);
  $("btn-restart").addEventListener("click", startTest);
  $("btn-next").addEventListener("click", next);
  $("btn-reset").addEventListener("click", resetStats);
  selectedBase = BASES[0];
  refreshFilters();
}

function refreshFilters() {
  const fams = [...new Set(selectedBase.words.map((w) => w.fam).filter(Boolean))];
  populateSelect(
    $("fam-select"),
    [["all", "Toutes les familles"]].concat(
      fams.map((f) => [f, `${FAM_LABELS[f] || f} (${selectedBase.words.filter((w) => w.fam === f).length})`])
    )
  );
  refreshCatSelect();
  refreshPoolInfo();
}

function refreshCatSelect() {
  const fam = $("fam-select").value;
  const cats = [...new Set(
    selectedBase.words
      .filter((w) => fam === "all" || w.fam === fam)
      .map((w) => w.cat)
      .filter(Boolean)
  )];
  populateSelect($("cat-select"), [["all", "Toutes les catégories"]].concat(cats.map((c) => [c, c])));
}

function currentPool() {
  const fam = $("fam-select").value;
  const cat = $("cat-select").value;
  const st = $("status-select").value;
  return selectedBase.words.filter((w) =>
    (fam === "all" || w.fam === fam) &&
    (cat === "all" || w.cat === cat) &&
    (st === "all" || statusOf(sticksOf(w)) === st)
  );
}

function refreshPoolInfo() {
  const n = currentPool().length;
  $("pool-info").textContent = `${n} mot${n > 1 ? "s" : ""} dans le tirage.`;
  const c = { neu: 0, wiederholen: 0, gelernt: 0 };
  selectedBase.words.forEach((w) => c[statusOf(sticksOf(w))]++);
  $("stats-info").textContent = `Compteurs — neu : ${c.neu} · wiederholen : ${c.wiederholen} · gelernt : ${c.gelernt}`;
}

function resetStats() {
  if (confirm("Remettre tous les compteurs d'apprentissage à zéro ?")) {
    stats = {};
    saveStats();
    refreshPoolInfo();
  }
}

function questionText(word) {
  return reverse ? word.fr : word.de;
}

function optionLabel(word) {
  return reverse ? word.de : word.fr;
}

function buildOptions(word) {
  const correctVal = optionLabel(word);
  const opts = [];
  const ffWords = shuffle(
    (word.ff || [])
      .map((k) => selectedBase.words.find((w) => w.de === k))
      .filter((w) => w && optionLabel(w) !== correctVal)
  );
  if (ffWords.length) opts.push(ffWords[0]);
  const sameFam = shuffle(
    selectedBase.words.filter(
      (w) => w.fam === word.fam && w.de !== word.de && optionLabel(w) !== correctVal
    )
  );
  for (const w of sameFam) {
    if (opts.length >= CHOICES_PER_QUESTION - 1) break;
    if (!opts.some((o) => o.de === w.de)) opts.push(w);
  }
  if (opts.length < CHOICES_PER_QUESTION - 1) {
    for (const w of shuffle(selectedBase.words)) {
      if (opts.length >= CHOICES_PER_QUESTION - 1) break;
      if (w.de !== word.de && !opts.some((o) => o.de === w.de) && optionLabel(w) !== correctVal) {
        opts.push(w);
      }
    }
  }
  return shuffle([word, ...opts]);
}

function startTest() {
  reverse = $("dir-select").value === "fr-de";
  const pool = shuffle(currentPool()).slice(0, QUESTIONS_PER_TEST);
  if (pool.length === 0) {
    alert("Aucun mot ne correspond à ces filtres.");
    return;
  }
  quiz = pool.map((word) => ({ word, options: buildOptions(word) }));
  currentIndex = 0;
  score = 0;
  sticksGained = 0;
  mistakes = [];
  showScreen("screen-quiz");
  showQuestion();
}

function showScreen(name) {
  ["screen-start", "screen-quiz", "screen-result"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== name);
  });
}

function showQuestion() {
  locked = false;
  const item = quiz[currentIndex];
  $("progress").textContent = `Question ${currentIndex + 1} / ${quiz.length}`;
  $("score-live").textContent = `Score : ${score}`;
  $("question-word").textContent = questionText(item.word);
  $("feedback").textContent = "";
  $("feedback").className = "";
  $("btn-next").classList.add("hidden");

  const container = $("answers");
  container.innerHTML = "";
  item.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = optionLabel(option);
    btn.dataset.val = optionLabel(option);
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

  const correctVal = optionLabel(item.word);
  if (option === item.word) {
    score++;
    sticksGained++;
    stats[selectedBase.id] = stats[selectedBase.id] || {};
    stats[selectedBase.id][item.word.de] = (stats[selectedBase.id][item.word.de] || 0) + 1;
    saveStats();
    btn.classList.add("correct");
    $("feedback").textContent = "Correct !";
    $("feedback").className = "good";
  } else {
    btn.classList.add("wrong");
    mistakes.push(item.word);
    const rightBtn = buttons.find((b) => b.dataset.val === correctVal);
    rightBtn.classList.add("correct");
    $("feedback").textContent = `Faux — la bonne réponse était « ${correctVal} ».`;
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
  $("final-progress").textContent = `Bâtons cochés pendant ce test : ${sticksGained}.`;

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
      li.textContent = `${word.de} — ${word.fr} · ${sticksOf(word)} ✓`;
      reviewList.appendChild(li);
    });
  }
}

initBaseSelect(); traitement, la finition", status: "neu" },
      { de: "die Schlichtheit", fr: "la simplicité", status: "neu" },
      { de: "die Bezeichnung", fr: "la désignation", status: "neu" },
      { de: "das Geschoss", fr: "le projectile (ou l'étage)", status: "neu" },
      { de: "die Berechnung", fr: "le calcul", status: "neu" },
      { de: "die Breite", fr: "la largeur", status: "neu" },
      { de: "die Abfolge", fr: "la succession, l'enchaînement", status: "neu" },
      { de: "die Verteilung", fr: "la répartition", status: "neu" },
      { de: "die Auffassung", fr: "la conception, l'interprétation", status: "neu" },
      { de: "der Ansatz", fr: "le point de départ, l'approche", status: "neu" },
      { de: "die Erscheinung", fr: "l'apparition, le phénomène", status: "neu" },
      { de: "die Reihung", fr: "la succession ordonnée", status: "neu" },
      { de: "die Zurücknahme", fr: "le retrait, la retenue", status: "neu" },
      { de: "der Wert", fr: "la valeur", status: "neu" },
      { de: "die Gestik", fr: "la gestuelle", status: "neu" },
      { de: "die Verknappung", fr: "la condensation", status: "neu" },
      { de: "die Regelhaftigkeit", fr: "le caractère régulier", status: "neu" },
      { de: "die Gegenstände", fr: "les objets, le réel", status: "neu" },
      { de: "die Ausdehnung", fr: "l'extension, l'étendue", status: "neu" },
      { de: "die Tiefenwirkung", fr: "l'effet de profondeur", status: "neu" },
      { de: "die Wirkung", fr: "l'effet", status: "neu" },
      { de: "das Feld / die Felder", fr: "le champ, le domaine", status: "neu" },
      { de: "die Spur", fr: "la trace", status: "neu" },
      { de: "die Stimmung", fr: "l'ambiance, l'atmosphère", status: "neu" },
      { de: "das Rätsel", fr: "l'énigme", status: "neu" },
      { de: "untersuchen (+ Akk.)", fr: "étudier, analyser", status: "gelernt" },
      { de: "helfen (+ Dativ)", fr: "aider", status: "gelernt" },
      { de: "sich anmelden", fr: "s'inscrire", status: "gelernt" },
      { de: "ergänzen (+ Akk.)", fr: "compléter", status: "gelernt" },
      { de: "unterschreiben", fr: "signer", status: "gelernt" },
      { de: "sich beschäftigen mit (+ Dativ)", fr: "s'occuper de", status: "neu" },
      { de: "umziehen (zieht um)", fr: "déménager", status: "gelernt" },
      { de: "vorschlagen (+ Dativ)", fr: "proposer", status: "neu" },
      { de: "korrigieren", fr: "corriger", status: "neu" },
      { de: "verbessern", fr: "améliorer", status: "neu" },
      { de: "tragen (trug, getragen)", fr: "porter", status: "neu" },
      { de: "malen", fr: "peindre", status: "neu" },
      { de: "sich Zeit nehmen", fr: "prendre son temps", status: "neu" },
      { de: "erkunden", fr: "explorer", status: "neu" },
      { de: "entstehen (entstand, entstanden)", fr: "naître, émerger", status: "neu" },
      { de: "vorbeischauen", fr: "passer voir", status: "neu" },
      { de: "beibringen (jdm etwas beibringen)", fr: "enseigner qc à qn", status: "neu" },
      { de: "verzaubern (jdn verzaubern)", fr: "ensorceler", status: "wiederholen" },
      { de: "sich erstrecken", fr: "s'étendre", status: "neu" },
      { de: "wechseln", fr: "changer, échanger", status: "wiederholen" },
      { de: "verschieben", fr: "déplacer, reporter", status: "neu" },
      { de: "entführen (jdn entführen)", fr: "enlever, ravir", status: "neu" },
      { de: "abzielen auf (+ Akk.)", fr: "viser à", status: "neu" },
      { de: "erleben", fr: "vivre (une expérience)", status: "neu" },
      { de: "aufheben", fr: "ramasser ; abolir ; garder", status: "neu" },
      { de: "vermögen", fr: "pouvoir (littéraire)", status: "neu" },
      { de: "schätzen / wertschätzen", fr: "apprécier, estimer", status: "neu" },
      { de: "sich verabreden", fr: "convenir d'un rdv", status: "neu" },
      { de: "verschmelzen / verbinden", fr: "fusionner, unir", status: "neu" },
      { de: "warten auf (+ Akk.)", fr: "attendre", status: "neu" },
      { de: "sich erinnern an (+ Akk.)", fr: "se souvenir de", status: "neu" },
      { de: "herausnehmen", fr: "sortir qc", status: "neu" },
      { de: "herauskommen", fr: "sortir", status: "neu" },
      { de: "herausfinden", fr: "découvrir", status: "neu" },
      { de: "ausleihen (+ Dativ)", fr: "emprunter", status: "neu" },
      { de: "besuchen", fr: "visiter", status: "neu" },
      { de: "sich etwas ansehen", fr: "regarder qc", status: "neu" },
      { de: "nachdenken über (+ Akk.)", fr: "réfléchir à", status: "neu" },
      { de: "zeichnen", fr: "dessiner", status: "wiederholen" },
      { de: "einzeichnen", fr: "tracer", status: "wiederholen" },
      { de: "leisten", fr: "accomplir, réaliser", status: "neu" },
      { de: "überprüfen", fr: "vérifier", status: "neu" },
      { de: "setzen", fr: "poser, placer", status: "neu" },
      { de: "entschlüsseln", fr: "décoder", status: "neu" },
      { de: "aufspannen", fr: "tendre, monter (un cadre)", status: "neu" },
      { de: "liefern", fr: "fournir, livrer", status: "neu" },
      { de: "ablesen", fr: "lire, déduire de", status: "neu" },
      { de: "gestalten", fr: "façonner, composer", status: "neu" },
      { de: "nachvollziehen", fr: "saisir en suivant", status: "neu" },
      { de: "kennzeichnen", fr: "caractériser", status: "neu" },
      { de: "beruhen auf (+ Dativ)", fr: "reposer sur", status: "neu" },
      { de: "offenbaren", fr: "révéler", status: "neu" },
      { de: "sondieren", fr: "sonder, explorer", status: "neu" },
      { de: "sich kümmern um (+ Akk.)", fr: "s'occuper de, prendre soin de", status: "neu" },
      { de: "aufweisen (weist auf)", fr: "présenter, comporter", status: "neu" },
      { de: "münden in (+ Akk.)", fr: "aboutir à", status: "neu" },
      { de: "sich befassen mit (+ Dativ)", fr: "traiter de, s'occuper de", status: "neu" },
      { de: "verweisen auf (+ Akk.)", fr: "référer à", status: "neu" },
      { de: "vermeiden", fr: "éviter", status: "neu" },
      { de: "begreifen (begriff, begriffen)", fr: "saisir, comprendre", status: "neu" },
      { de: "erscheinen", fr: "apparaître", status: "neu" },
      { de: "schulen", fr: "entraîner, former", status: "neu" },
      { de: "sich versöhnen", fr: "se réconcilier", status: "neu" },
      { de: "Nein sagen (+ Dativ)", fr: "dire non", status: "neu" },
      { de: "bestimmen durch (+ Akk.)", fr: "définir par", status: "neu" },
      { de: "barrierefrei", fr: "accessible, sans obstacles", status: "gelernt" },
      { de: "psychisch", fr: "psychique, mental", status: "gelernt" },
      { de: "treu", fr: "fidèle", status: "gelernt" },
      { de: "ausgefüllt", fr: "rempli", status: "gelernt" },
      { de: "eigenständig", fr: "indépendant", status: "neu" },
      { de: "umgangssprachlich", fr: "familier", status: "neu" },
      { de: "wiederkehrend", fr: "récurrent", status: "neu" },
      { de: "erworben", fr: "acquis", status: "neu" },
      { de: "unbedingt", fr: "absolument", status: "neu" },
      { de: "ursprünglich", fr: "originel, initial", status: "neu" },
      { de: "geheimnisvoll", fr: "mystérieux", status: "wiederholen" },
      { de: "verzaubert", fr: "enchanté", status: "wiederholen" },
      { de: "rätselhaft", fr: "énigmatique", status: "wiederholen" },
      { de: "erstmalig", fr: "pour la première fois", status: "neu" },
      { de: "beschränkt", fr: "limité", status: "neu" },
      { de: "festgelegt", fr: "fixé, déterminé", status: "neu" },
      { de: "häufig", fr: "fréquent", status: "neu" },
      { de: "bühnenbildhaft", fr: "théâtral, scénographique", status: "neu" },
      { de: "sorglos", fr: "insouciant", status: "neu" },
      { de: "wesentlich", fr: "essentiel", status: "neu" },
      { de: "hergestellt", fr: "fabriqué, produit", status: "neu" },
      { de: "lesbar", fr: "lisible", status: "neu" },
      { de: "kontinentübergreifend", fr: "intercontinental", status: "neu" },
      { de: "aufgeladen", fr: "chargé (de sens)", status: "neu" },
      { de: "unterschiedlich", fr: "différent, varié", status: "wiederholen" },
      { de: "einzeln", fr: "individuel, singulier", status: "neu" },
      { de: "gleichermassen", fr: "égal (de la même manière)", status: "neu" },
      { de: "sichtbar", fr: "visible", status: "neu" },
      { de: "unsichtbar", fr: "invisible", status: "neu" },
      { de: "zart", fr: "délicat", status: "neu" },
      { de: "dezent", fr: "discret, sobre", status: "neu" },
      { de: "zurückhaltend", fr: "retenu", status: "neu" },
      { de: "leicht", fr: "léger", status: "neu" },
      { de: "expressiv", fr: "expressif", status: "neu" },
      { de: "vielfältig", fr: "divers, varié", status: "wiederholen" },
      { de: "akribisch", fr: "méticuleux", status: "neu" },
      { de: "rechtwinklig", fr: "à angle droit", status: "neu" },
      { de: "fein", fr: "fin, subtil", status: "neu" },
      { de: "ausschließlich", fr: "exclusivement (aussi adv.)", status: "neu" },
      { de: "bedingungslos", fr: "sans condition", status: "neu" },
      { de: "anmutend", fr: "d'apparence", status: "neu" },
      { de: "greifend", fr: "saisissant, pénétrant", status: "neu" },
      { de: "schlüssig", fr: "cohérent, concluant", status: "neu" },
      { de: "versilbert", fr: "argenté", status: "neu" },
      { de: "trügerisch", fr: "trompeur", status: "neu" },
      { de: "rein", fr: "pur", status: "neu" },
      { de: "geistig", fr: "intellectuel, spirituel", status: "neu" },
      { de: "streng", fr: "strict, rigoureux", status: "neu" },
      { de: "selbständig", fr: "autonome, indépendant", status: "wiederholen" },
      { de: "ausgeprägt", fr: "marqué, prononcé", status: "neu" },
      { de: "anspruchsvoll", fr: "exigeant", status: "neu" },
      { de: "erstrebenswert", fr: "digne d'être désiré", status: "neu" },
      { de: "schädlich", fr: "nocif", status: "neu" },
      { de: "etwas anderes", fr: "quelque chose de différent", status: "gelernt" },
      { de: "worauf", fr: "sur quoi", status: "neu" },
      { de: "seit (+ Dativ)", fr: "depuis", status: "wiederholen" },
      { de: "dazwischen", fr: "entre les deux", status: "neu" },
      { de: "dergestalt", fr: "de telle sorte", status: "neu" },
      { de: "allerdings", fr: "certes, toutefois", status: "neu" },
      { de: "inwiefern", fr: "dans quelle mesure", status: "neu" },
      { de: "besonders", fr: "surtout", status: "neu" },
      { de: "anhand (+ Gen.)", fr: "à l'aide de", status: "neu" },
      { de: "es heißt / das bedeutet", fr: "cela signifie", status: "neu" },
      { de: "was bedeutet …?", fr: "que signifie …?", status: "gelernt" },
      { de: "Wie sagt man …?", fr: "comment dit-on …?", status: "neu" },
      { de: "sich gegenseitig helfen", fr: "s'entraider", status: "gelernt" },
      { de: "in der Lage sein, zu + Infinitiv", fr: "être en mesure de", status: "wiederholen" },
      { de: "Lust haben, zu + Infinitiv", fr: "avoir envie de", status: "wiederholen" },
      { de: "Angst haben vor + Substantiv", fr: "avoir peur de", status: "wiederholen" },
      { de: "das Ziel ist, zu + Infinitiv", fr: "le but est de", status: "wiederholen" },
      { de: "denk daran, zu + Infinitiv", fr: "pense à + inf.", status: "wiederholen" },
      { de: "das macht mir Angst (Angst machen)", fr: "ça me fait peur", status: "wiederholen" },
      { de: "bestehend aus + Dativ", fr: "constitué de", status: "wiederholen" },
      { de: "ein Rätsel stellen / lösen / raten", fr: "poser / résoudre / deviner une énigme", status: "neu" },
      { de: "du hast recht", fr: "tu as raison", status: "neu" },
      { de: "über Gefühle sprechen", fr: "parler de ses sentiments", status: "neu" },
      { de: "die Wahrnehmung schulen", fr: "entraîner sa perception", status: "neu" },
      { de: "sich vorstellen", fr: "se présenter", status: "gelernt" },
      { de: "melden", fr: "signaler", status: "neu" },
      { de: "entwickeln", fr: "développer", status: "neu" },
      { de: "die Ausführung", fr: "l'exécution", status: "neu" },
      { de: "die Durchführung", fr: "la mise en œuvre", status: "neu" },
      { de: "die Richtung", fr: "la direction", status: "neu" },
      { de: "der Vormieter", fr: "le locataire précédent", status: "wiederholen" },
      { de: "das Thema", fr: "le sujet", status: "neu" },
      { de: "das Fach", fr: "la matière", status: "neu" },
      { de: "das Geheimnis", fr: "le secret", status: "neu" },
      { de: "die Geheimhaltung", fr: "la confidentialité", status: "neu" },
      { de: "das Licht", fr: "la lumière", status: "neu" },
      { de: "expressionistisch", fr: "expressionniste", status: "neu" },
      { de: "der Buchstabe", fr: "la lettre", status: "neu" },
      { de: "die Schrift", fr: "l'écriture", status: "neu" },
      { de: "anschließen", fr: "brancher", status: "wiederholen" },
      { de: "anschließend", fr: "ensuite", status: "wiederholen" },
      { de: "sondern", fr: "mais plutôt", status: "neu" },
      { de: "du bist richtig", fr: "c'est correct", status: "neu" },
      { de: "sie", fr: "elle", status: "neu" },
      { de: "die Gelegenheit", fr: "l'occasion", status: "neu" },
      { de: "der Konsum", fr: "la consommation", status: "neu" },
      { de: "die Konzeption", fr: "la conception", status: "neu" },
      { de: "aufstehen", fr: "se lever", status: "neu" },
      { de: "stillen", fr: "apaiser, allaiter", status: "neu" }
    ]
  }
];

const QUESTIONS_PER_TEST = 10;
const CHOICES_PER_QUESTION = 4;

let selectedBase = null;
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

function initPriorityOption() {
  const label = document.createElement("label");
  const cb = document.createElement("input");
  cb.type = "checkbox";
  cb.id = "opt-priority";
  label.appendChild(cb);
  label.appendChild(document.createTextNode(" Prioriser les mots à revoir"));
  $("base-select").after(label);
}

function initBaseSelect() {
  const select = $("base-select");
  BASES.forEach((base) => {
    const option = document.createElement("option");
    option.value = base.id;
    option.textContent = `${base.name} (${base.words.length} mots)`;
    select.appendChild(option);
  });
  select.addEventListener("change", () => {
    selectedBase = BASES.find((b) => b.id === select.value);
    updateWordCount();
  });
  initPriorityOption();
  selectedBase = BASES[0];
  updateWordCount();
}

function updateWordCount() {
  $("word-count-info").textContent = `Base actuelle : ${selectedBase.words.length} mots.`;
  const hasStatus = selectedBase.words.some((w) => w.status);
  $("opt-priority").parentNode.style.display = hasStatus ? "block" : "none";
  $("opt-priority").checked = false;
}

function pickWords(words) {
  const prioritize = $("opt-priority").checked;
  if (!prioritize) return shuffle(words).slice(0, QUESTIONS_PER_TEST);
  const prio = shuffle(words.filter((w) => w.status === "wiederholen"));
  const rest = shuffle(words.filter((w) => w.status !== "wiederholen"));
  return shuffle([...prio, ...rest]).slice(0, QUESTIONS_PER_TEST);
}

function buildQuiz() {
  const words = pickWords(selectedBase.words);
  quiz = words.map((word) => {
    const distractors = shuffle(
      selectedBase.words.filter((v) => v.fr !== word.fr)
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

initBaseSelect();
