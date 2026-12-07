const QUESTIONS_PER_TEST = 10;
let CHOICES_PER_QUESTION = 4;
const STORAGE_KEY = "vokabel_stats_v1";
const GIST_TOKEN_KEY = "vokabel_gist_token";
const GIST_ID_KEY = "vokabel_gist_id";
const GIST_FILENAME = "progression.json";
const GIST_DESCRIPTION = "Test de vocabulaire allemand — progression";
const FAM_LABELS = {
  subst: "Substantifs",
  verb: "Verbes",
  adj: "Adjectifs",
  adv: "Adverbes",
  expr: "Expressions",
  pron: "Pronoms",
  prep: "Prépositions"
};

const THEMA_OF = {};
for (const [cat, list] of Object.entries(THEMEN)) {
  for (const wd of list.split("|")) THEMA_OF[wd] = cat;
}

const CAT_RULES = [
  { id: "ung", label: "suffixe -ung", re: /ung$/i },
  { id: "heit", label: "suffixe -heit", re: /heit$/i },
  { id: "keit", label: "suffixe -keit", re: /keit$/i },
  { id: "schaft", label: "suffixe -schaft", re: /schaft$/i },
  { id: "tion", label: "suffixe -tion", re: /tion$/i },
  { id: "ieren", label: "suffixe -ieren", re: /ieren$/i },
  { id: "lich", label: "suffixe -lich", re: /lich$/i },
  { id: "isch", label: "suffixe -isch", re: /isch$/i },
  { id: "bar", label: "suffixe -bar", re: /bar$/i },
  { id: "los", label: "suffixe -los", re: /los$/i },
  { id: "chen", label: "suffixe -chen", re: /chen$/i },
  { id: "zuru", label: "préfixe zurück-", re: /^zurück/i, verbOnly: true },
  { id: "ver", label: "préfixe ver-", re: /^ver/i, verbOnly: true },
  { id: "be", label: "préfixe be-", re: /^be/i, verbOnly: true },
  { id: "er", label: "préfixe er-", re: /^er/i, verbOnly: true },
  { id: "ent", label: "préfixe ent-", re: /^ent/i, verbOnly: true },
  { id: "un", label: "préfixe un-", re: /^un/i, verbOnly: true },
  { id: "zer", label: "préfixe zer-", re: /^zer/i, verbOnly: true },
  { id: "miss", label: "préfixe miss-", re: /^miss/i, verbOnly: true },
  { id: "ab", label: "préfixe ab-", re: /^ab/i, verbOnly: true },
  { id: "an", label: "préfixe an-", re: /^an/i, verbOnly: true },
  { id: "auf", label: "préfixe auf-", re: /^auf/i, verbOnly: true },
  { id: "aus", label: "préfixe aus-", re: /^aus/i, verbOnly: true },
  { id: "ein", label: "préfixe ein-", re: /^ein/i, verbOnly: true },
  { id: "mit", label: "préfixe mit-", re: /^mit/i, verbOnly: true },
  { id: "nach", label: "préfixe nach-", re: /^nach/i, verbOnly: true },
  { id: "vor", label: "préfixe vor-", re: /^vor/i, verbOnly: true },
  { id: "zu", label: "préfixe zu-", re: /^zu/i, verbOnly: true },
  { id: "ueber", label: "préfixe über-", re: /^über/i, verbOnly: true },
  { id: "unter", label: "préfixe unter-", re: /^unter/i, verbOnly: true }
];

function assignCat(word) {
  const de = word.de.replace(/^(der|die|das)\s+/i, "");
  for (const r of CAT_RULES) {
    if (r.verbOnly && word.fam !== "verb") continue;
    if (r.re.test(de)) return r.id;
  }
  return "";
}

for (const b of BASES) {
  for (const w of b.words) {
    w.thema = THEMA_OF[w.de] || "funk";
    w.cat = assignCat(w);
  }
}

let stats = loadStats();
const MARKS_KEY = "vokabel_marks_v1";
let marks = loadMarks();
let selectedBase = null;
let reverse = false;
let quiz = [];
let currentIndex = 0;
let score = 0;
let sticksGained = 0;
let mistakes = [];
let ignored = 0;
let locked = false;
let quizStopped = false;

const $ = (id) => document.getElementById(id);

function loadStats() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch (e) { return {}; }
}

function saveStats() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stats)); } catch (e) {}
}

function loadMarks() {
  try { return JSON.parse(localStorage.getItem(MARKS_KEY)) || {}; }
  catch (e) { return {}; }
}

function saveMarks() {
  try { localStorage.setItem(MARKS_KEY, JSON.stringify(marks)); } catch (e) {}
}

function isMarked(de, kind) {
  return !!(marks[de] && marks[de][kind]);
}

function toggleMark(de, kind, on) {
  if (on) {
    (marks[de] = marks[de] || {})[kind] = 1;
  } else if (marks[de]) {
    delete marks[de][kind];
    if (!Object.keys(marks[de]).length) delete marks[de];
  }
  saveMarks();
}

function sticksOf(word) {
  const baseId = word._base || selectedBase.id;
  return (stats[baseId] && stats[baseId][word.de]) || 0;
}

function statusOf(n) {
  return n >= 5 ? "gelernt" : n === 4 ? "encours" : n >= 2 ? "wiederholen" : "neu";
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

const ALL_BASE = { id: "all", name: "Toutes les bases", words: [] };

function buildAllBase() {
  const seen = new Set();
  const words = [];
  for (const b of BASES) {
    for (const w of b.words) {
      const key = w.de.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      words.push({ ...w, _base: b.id });
    }
  }
  ALL_BASE.words = words;
}

function migrateStats() {
  const trav = stats.travail;
  if (!trav) return;
  let changed = false;
  for (const b of BASES) {
    if (b.id === "travail") continue;
    for (const w of b.words) {
      const v = trav[w.de];
      if (typeof v === "number" && v > ((stats[b.id] && stats[b.id][w.de]) || 0)) {
        stats[b.id] = stats[b.id] || {};
        stats[b.id][w.de] = v;
        changed = true;
      }
    }
  }
  const travailBase = BASES.find((b) => b.id === "travail");
  for (const k of Object.keys(trav)) {
    if (!travailBase.words.some((w) => w.de === k)) {
      delete trav[k];
      changed = true;
    }
  }
  if (changed) saveStats();
}

function homeBaseId(word) {
  return word._base || selectedBase.id;
}

function initBaseSelect() {
  const select = $("base-select");
  buildAllBase();
  migrateStats();
  populateSelect(select, [["all", `Toutes les bases (${ALL_BASE.words.length} mots)`]]
    .concat(BASES.map((b) => [b.id, `${b.name} (${b.words.length} mots)`])));
  select.addEventListener("change", () => {
    selectedBase = select.value === "all" ? ALL_BASE : BASES.find((b) => b.id === select.value);
    refreshFilters();
  });
  $("dir-select").addEventListener("change", refreshPoolInfo);
  $("fam-select").addEventListener("change", () => {
    refreshCatSelect();
    refreshPoolInfo();
  });
  $("cat-select").addEventListener("change", refreshPoolInfo);
  $("thema-select").addEventListener("change", refreshPoolInfo);
  $("status-select").addEventListener("change", refreshPoolInfo);
  $("btn-start").addEventListener("click", startTest);
  $("btn-restart").addEventListener("click", startTest);
  $("btn-next").addEventListener("click", next);
  $("btn-stop").addEventListener("click", stopTest);
  $("btn-reset").addEventListener("click", resetStats);
  $("btn-menu").addEventListener("click", goMenu);
  $("btn-lists").addEventListener("click", goLists);
  $("btn-lists-back").addEventListener("click", goMenu);
  $("mark-fav").addEventListener("change", () => {
    toggleMark(quiz[currentIndex].word.de, "fav", $("mark-fav").checked);
  });
  $("mark-quest").addEventListener("change", () => {
    toggleMark(quiz[currentIndex].word.de, "quest", $("mark-quest").checked);
  });
  $("mark-acquis").addEventListener("change", () => {
    toggleMark(quiz[currentIndex].word.de, "acquis", $("mark-acquis").checked);
  });
  $("btn-ignore").addEventListener("click", ignoreQuestion);
  $("excl-acquis").addEventListener("change", refreshPoolInfo);
  initCloudUi();
  selectedBase = select.value === "all" ? ALL_BASE : BASES.find((b) => b.id === select.value);
  refreshFilters();
}

function cloudMsg(text) {
  $("cloud-status").textContent = text;
}

function initCloudUi() {
  cloudMsg(localStorage.getItem(GIST_TOKEN_KEY) ? "Token enregistré ✔" : "");
  $("btn-save-token").addEventListener("click", saveToken);
  $("btn-cloud-save").addEventListener("click", onlineSave);
  $("btn-cloud-load").addEventListener("click", onlineLoad);
}

async function ghFetch(path, options) {
  const token = localStorage.getItem(GIST_TOKEN_KEY);
  if (!token) throw new Error("Aucun token enregistré.");
  return fetch("https://api.github.com" + path, Object.assign({}, options || {}, {
    headers: Object.assign(
      { Accept: "application/vnd.github+json", Authorization: "Bearer " + token },
      (options && options.headers) || {}
    )
  }));
}

async function saveToken() {
  const val = $("token-input").value.trim();
  if (!val) {
    cloudMsg("Colle d'abord ton token dans le champ.");
    return;
  }
  localStorage.setItem(GIST_TOKEN_KEY, val);
  try {
    const res = await ghFetch("/user");
    if (!res.ok) throw new Error("code " + res.status);
    const me = await res.json();
    $("token-input").value = "";
    cloudMsg("Token enregistré ✔ (connecté : " + me.login + ")");
  } catch (e) {
    localStorage.removeItem(GIST_TOKEN_KEY);
    cloudMsg("Token invalide — rien n'a été enregistré.");
  }
}

async function findGist() {
  const cached = localStorage.getItem(GIST_ID_KEY);
  if (cached) {
    const res = await ghFetch("/gists/" + cached);
    if (res.ok) return res.json();
    localStorage.removeItem(GIST_ID_KEY);
  }
  const res = await ghFetch("/gists?per_page=100");
  if (!res.ok) throw new Error("code " + res.status);
  const list = await res.json();
  const found = (list || []).find(
    (g) => g.description === GIST_DESCRIPTION && g.files && g.files[GIST_FILENAME]
  );
  if (found) localStorage.setItem(GIST_ID_KEY, found.id);
  return found || null;
}

async function onlineSave() {
  cloudMsg("Sauvegarde en cours…");
  try {
    const payload = JSON.stringify({ version: 1, savedAt: new Date().toISOString(), stats: stats });
    const gist = await findGist();
    const body = JSON.stringify({ files: { [GIST_FILENAME]: { content: payload } } });
    const res = gist
      ? await ghFetch("/gists/" + gist.id, { method: "PATCH", body: body })
      : await ghFetch("/gists", {
          method: "POST",
          body: JSON.stringify({ description: GIST_DESCRIPTION, public: false, files: { [GIST_FILENAME]: { content: payload } } })
        });
    if (!res.ok) throw new Error("code " + res.status);
    const g = await res.json();
    localStorage.setItem(GIST_ID_KEY, g.id);
    cloudMsg("Sauvegardé en ligne ✔ (" + new Date().toLocaleString() + ")");
  } catch (e) {
    cloudMsg("Échec de la sauvegarde — " + e.message);
  }
}

async function onlineLoad() {
  cloudMsg("Chargement…");
  try {
    const gist = await findGist();
    if (!gist) {
      cloudMsg("Aucune sauvegarde en ligne trouvée — fais d'abord une sauvegarde.");
      return;
    }
    const file = gist.files[GIST_FILENAME];
    if (!file || file.truncated) {
      cloudMsg("Sauvegarde en ligne illisible.");
      return;
    }
    const data = JSON.parse(file.content);
    if (!data || !data.stats) {
      cloudMsg("Sauvegarde en ligne vide.");
      return;
    }
    let merged = 0;
    for (const baseId of Object.keys(data.stats)) {
      stats[baseId] = stats[baseId] || {};
      for (const de of Object.keys(data.stats[baseId])) {
        const v = data.stats[baseId][de] || 0;
        if (v > (stats[baseId][de] || 0)) {
          stats[baseId][de] = v;
          merged++;
        }
      }
    }
    saveStats();
    refreshPoolInfo();
    cloudMsg("Progression restaurée ✔ — " + merged + " compteur(s) mis à jour.");
  } catch (e) {
    cloudMsg("Échec du chargement — " + e.message);
  }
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
  refreshThemaSelect();
  refreshPoolInfo();
}

function refreshCatSelect() {
  const fam = $("fam-select").value;
  const pool = selectedBase.words.filter((w) => fam === "all" || w.fam === fam);
  const counts = {};
  for (const w of pool) {
    if (!w.cat) continue;
    counts[w.cat] = (counts[w.cat] || 0) + 1;
  }
  const entries = Object.entries(counts)
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([id, n]) => {
      const rule = CAT_RULES.find((r) => r.id === id);
      return [id, `${rule ? rule.label : id} (${n})`];
    });
  const useful = entries.length > 0;
  $("cat-select").classList.toggle("hidden", !useful);
  $("cat-label").classList.toggle("hidden", !useful);
  populateSelect($("cat-select"), [["all", "Toutes les familles"]].concat(entries));
}

function refreshThemaSelect() {
  const fam = $("fam-select").value;
  const pool = selectedBase.words.filter((w) => fam === "all" || w.fam === fam);
  const entries = Object.keys(THEMEN_LABELS)
    .map((id) => {
      const n = pool.filter((w) => w.thema === id).length;
      return [id, `${THEMEN_LABELS[id]} (${n})`];
    })
    .filter(([, label]) => !/\(0\)$/.test(label));
  populateSelect($("thema-select"), [["all", "Tous les thèmes"]].concat(entries));
}

function matchStatus(w) {
  const st = $("status-select").value;
  const acq = isMarked(w.de, "acquis");
  if (st === "acquis") return acq;
  if (st === "gelernt") return statusOf(sticksOf(w)) === "gelernt" && !acq;
  if (st === "all") return !(acq && $("excl-acquis").checked);
  return statusOf(sticksOf(w)) === st;
}

function currentPool() {
  const fam = $("fam-select").value;
  const cat = $("cat-select").value;
  const thema = $("thema-select").value;
  return selectedBase.words.filter((w) =>
    (fam === "all" || w.fam === fam) &&
    (cat === "all" || w.cat === cat) &&
    (thema === "all" || w.thema === thema) &&
    matchStatus(w)
  );
}

function refreshPoolInfo() {
  const n = currentPool().length;
  $("pool-info").textContent = `${n} mot${n > 1 ? "s" : ""} dans le tirage.`;
  const c = { neu: 0, wiederholen: 0, encours: 0, gelernt: 0, acquis: 0 };
  selectedBase.words.forEach((w) => {
    const s = statusOf(sticksOf(w));
    if (s === "gelernt" && isMarked(w.de, "acquis")) c.acquis++;
    else c[s]++;
  });
  $("stats-info").textContent = `Compteurs — neu : ${c.neu} · wiederholen : ${c.wiederholen} · en cours : ${c.encours} · gelernt (hors acquis) : ${c.gelernt} · acquis : ${c.acquis}`;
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
    if (!opts.some((o) => o.de === w.de) && !opts.some((o) => optionLabel(o) === optionLabel(w))) opts.push(w);
  }
  if (opts.length < CHOICES_PER_QUESTION - 1) {
    for (const w of shuffle(selectedBase.words)) {
      if (opts.length >= CHOICES_PER_QUESTION - 1) break;
      if (w.de !== word.de && !opts.some((o) => o.de === w.de) && optionLabel(w) !== correctVal && !opts.some((o) => optionLabel(o) === optionLabel(w))) {
        opts.push(w);
      }
    }
  }
  return shuffle([word, ...opts]);
}

function startTest() {
  reverse = $("dir-select").value === "fr-de";
  CHOICES_PER_QUESTION = parseInt($("choices-select").value, 10) || 4;
  const wanted = parseInt($("length-select").value, 10);
  const all = shuffle(currentPool());
  const pool = wanted > 0 ? all.slice(0, wanted) : all;
  if (pool.length === 0) {
    alert("Aucun mot ne correspond à ces filtres.");
    return;
  }
  quiz = pool.map((word) => ({ word, options: buildOptions(word) }));
  currentIndex = 0;
  score = 0;
  sticksGained = 0;
  mistakes = [];
  quizStopped = false;
  ignored = 0;
  showScreen("screen-quiz");
  showQuestion();
}

function stopTest() {
  if (!confirm(`Arrêter le test ? Les bâtons déjà gagnés (${sticksGained}) sont sauvegardés.`)) return;
  quizStopped = true;
  showResult();
}

function showScreen(name) {
  ["screen-start", "screen-quiz", "screen-result", "screen-lists"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== name);
  });
}

function findWord(de) {
  for (const b of BASES) {
    const w = b.words.find((x) => x.de === de);
    if (w) return w;
  }
  return null;
}

function goLists() {
  showScreen("screen-lists");
  const lists = { fav: $("fav-list"), quest: $("quest-list"), acquis: $("acq-list") };
  for (const k of Object.keys(lists)) lists[k].innerHTML = "";
  const counts = { fav: 0, quest: 0, acquis: 0 };
  for (const de of Object.keys(marks)) {
    const w = findWord(de);
    const line = `${de}${w ? " — " + w.fr : ""}${w ? ` · ${sticksOf(w)} ✓` : ""}`;
    for (const kind of ["fav", "quest", "acquis"]) {
      if (!isMarked(de, kind)) continue;
      const li = document.createElement("li");
      li.textContent = line;
      lists[kind].appendChild(li);
      counts[kind]++;
    }
  }
  $("fav-title").textContent = `⭐ Favoris (${counts.fav})`;
  $("quest-title").textContent = `❓ Interrogations (${counts.quest})`;
  $("acq-title").textContent = `✅ Acquis (${counts.acquis})`;
}

function showQuestion() {
  locked = false;
  const item = quiz[currentIndex];
  $("progress").textContent = `Question ${currentIndex + 1} / ${quiz.length}`;
  $("score-live").textContent = `Score : ${score}`;
  $("question-word").textContent = questionText(item.word);
  $("mark-fav").checked = isMarked(item.word.de, "fav");
  $("mark-quest").checked = isMarked(item.word.de, "quest");
  $("feedback").textContent = "";
  $("feedback").className = "";
  $("example").classList.add("hidden");
  $("btn-next").classList.add("hidden");
  $("btn-ignore").classList.remove("hidden");
  $("mark-acquis").checked = isMarked(item.word.de, "acquis");
  $("mark-acquis").disabled = statusOf(sticksOf(item.word)) !== "gelernt";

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
    const baseId = homeBaseId(item.word);
    stats[baseId] = stats[baseId] || {};
    stats[baseId][item.word.de] = (stats[baseId][item.word.de] || 0) + 1;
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

  $("btn-ignore").classList.add("hidden");
  $("score-live").textContent = `Score : ${score}`;
  showExample(item.word);

  if (currentIndex < quiz.length - 1) {
    $("btn-next").textContent = "Question suivante →";
    $("btn-next").classList.remove("hidden");
  } else {
    $("btn-next").textContent = "Voir le résultat →";
    $("btn-next").classList.remove("hidden");
  }
}

function showExample(word) {
  const map = (typeof BEISPIELE !== "undefined" && BEISPIELE[homeBaseId(word)]) || {};
  const b = map[word.de];
  const el2 = $("example");
  if (!b) {
    el2.textContent = "";
    el2.classList.add("hidden");
    return;
  }
  el2.textContent = `Beispiel : « ${b.bs} » — ${b.fr}`;
  el2.classList.remove("hidden");
}

function ignoreQuestion() {
  if (locked) return;
  locked = true;
  ignored++;
  const item = quiz[currentIndex];
  const buttons = Array.from($("answers").children);
  buttons.forEach((b) => (b.disabled = true));
  mistakes.push(item.word);
  const rightBtn = buttons.find((b) => b.dataset.val === optionLabel(item.word));
  rightBtn.classList.add("correct");
  $("feedback").textContent = `Ignoré — la réponse était « ${optionLabel(item.word)} ».`;
  $("feedback").className = "bad";
  $("btn-ignore").classList.add("hidden");
  $("score-live").textContent = `Score : ${score}`;
  showExample(item.word);
  if (currentIndex < quiz.length - 1) {
    $("btn-next").textContent = "Question suivante →";
    $("btn-next").classList.remove("hidden");
  } else {
    $("btn-next").textContent = "Voir le résultat →";
    $("btn-next").classList.remove("hidden");
  }
}

function goMenu() {
  showScreen("screen-start");
  refreshFilters();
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
  if (quizStopped) {
    $("final-score").textContent = `Score : ${score} / ${currentIndex + 1}`;
    $("final-progress").textContent = `Test arrêté — bâtons cochés sauvegardés : ${sticksGained}.`;
    $("final-comment").textContent = "Progression sauvegardée ✔";
  } else {
    const pct = Math.round((score / quiz.length) * 100);
    $("final-score").textContent = `${score} / ${quiz.length} (${pct} %)`;
    $("final-progress").textContent = `Bâtons cochés pendant ce test : ${sticksGained}.`;

    let comment;
    if (pct === 100) comment = "Parfait !";
    else if (pct >= 70) comment = "Très bien !";
    else if (pct >= 40) comment = "Pas mal, continue.";
    else comment = "Il faut réviser un peu.";
    $("final-comment").textContent = comment;
  }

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

initBaseSelect();
