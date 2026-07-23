import { DOMAINS, QUESTIONS } from "./questions.js";
import { QUESTION_TRANSLATIONS } from "./translations.js";

const SUPPORTED_LANGUAGES = ["nl", "fr", "en"];

const COPY = {
  nl: {
    skip: "Ga naar de inhoud",
    system: "Practice system online",
    kicker: "Copilot and Agent Administration Fundamentals",
    practiceTest: "Oefentoets",
    intro: "Test je kennis met realistische scenario’s over Microsoft 365-kernfuncties, Purview-governance en Copilot/agent-beheer.",
    start: "Start de toets",
    studyGuide: "Officiële study guide",
    setup: "Toetsopzet",
    session: "Sessie",
    questions: "Vragen",
    format: "Vorm",
    formatValue: "Meerkeuze",
    feedback: "Feedback",
    feedbackValue: "Direct",
    report: "Rapport",
    reportValue: "Per domein",
    missionMap: "Examendomeinen",
    disclaimer: "Onafhankelijke oefentoets, niet verbonden aan Microsoft.",
    scenario: "Scenario",
    next: "Volgende",
    result: "Bekijk resultaat",
    analysisComplete: "Analyse voltooid",
    totalScore: "Totaalscore",
    perDomain: "Per examendomein",
    domainLede: "Begin bij je zwakste domein. Daar win je het snelst punten.",
    improvePlan: "Verbeterplan",
    missed: "Gemiste vragen",
    retry: "Opnieuw",
    footer: "AB-900 oefentoets · geen officiële examenvragen",
    question: "Vraag",
    correct: "Correct.",
    incorrect: "Niet juist.",
    correctCount: "correct",
    weight: "Examenweging",
    priority: "Prioriteit",
    maintain: "Onderhouden",
    explanation: "Uitleg:",
    noneMissed: "Geen gemiste vragen — mooi zo.",
    bands: ["Sterk", "Bijna klaar", "Moet omhoog", "Prioriteit"],
    verdicts: [
      "Sterk eindresultaat. Houd de zwakkere deeldomeinen scherp met nieuwe scenario’s.",
      "Goede basis, maar nog niet examenzeker. Werk eerst de oranje en rode domeinen bij.",
      "Nog onvoldoende voor een comfortabele AB-900-poging. Prioriteer de laagst scorende domeinen.",
      "Nog te vroeg voor het examen. Bouw eerst een stevige basis per domein met Learn en praktijkoefeningen.",
    ],
    advice: [
      "Je staat sterk in {domain}. Houd dit warm met twee of drie scenario’s per week.",
      "Bijna op peil. Train vooral: {focus}.",
      "Dit domein remt je score. Werk gerichte praktijkoefeningen af rond: {focus}.",
      "Pak dit eerst aan. Het is een kerndomein ({weight}). Start met Microsoft Learn en praktijkoefeningen rond: {focus}.",
    ],
    domains: {
      core: { label: "Kernfuncties & objecten van Microsoft 365", short: "Core", focus: ["Licenties & M365-beheercentrum", "Exchange-, SharePoint- en Teams-objecten", "Zero Trust, Entra, CA, SSO & MFA", "Defender XDR, PIM, app-registraties & auditlogs"] },
      governance: { label: "Gegevensbescherming & governance", short: "Governance", focus: ["Purview IP, DLP, IRM, CC, DSPM for AI & DLM", "Gevoeligheidslabels, classificatie & retentie", "Copilot-gegevenstoegang & verantwoordelijke AI", "Compliance Manager, Data Explorer & oversharing"] },
      copilot: { label: "Basisbeheer van Copilot & agents", short: "Copilot", focus: ["Copilot vs agents, licentie vs PAYG", "Features, Researcher, Analyst & custom agents", "Licenties, billing policies & Analytics", "Promptbeheer & agenttoegang via M365 + Power Platform"] },
    },
  },
  fr: {
    skip: "Aller au contenu",
    system: "Système d’entraînement en ligne",
    kicker: "Fondamentaux d’administration Copilot et agents",
    practiceTest: "Test d’entraînement",
    intro: "Testez vos connaissances avec des scénarios réalistes sur les fonctions Microsoft 365, la gouvernance Purview et l’administration Copilot/agents.",
    start: "Commencer le test",
    studyGuide: "Guide d’étude officiel",
    setup: "Configuration du test",
    session: "Session",
    questions: "Questions",
    format: "Format",
    formatValue: "Choix multiple",
    feedback: "Retour",
    feedbackValue: "Immédiat",
    report: "Rapport",
    reportValue: "Par domaine",
    missionMap: "Domaines de l’examen",
    disclaimer: "Test indépendant, sans affiliation avec Microsoft.",
    scenario: "Scénario",
    next: "Suivant",
    result: "Voir le résultat",
    analysisComplete: "Analyse terminée",
    totalScore: "Score total",
    perDomain: "Par domaine d’examen",
    domainLede: "Commencez par votre domaine le plus faible : c’est là que vous gagnerez le plus vite des points.",
    improvePlan: "Plan d’amélioration",
    missed: "Questions manquées",
    retry: "Recommencer",
    footer: "Test d’entraînement AB-900 · questions non officielles",
    question: "Question",
    correct: "Correct.",
    incorrect: "Incorrect.",
    correctCount: "correctes",
    weight: "Pondération",
    priority: "Priorité",
    maintain: "À maintenir",
    explanation: "Explication :",
    noneMissed: "Aucune question manquée — très bien.",
    bands: ["Solide", "Presque prêt", "À améliorer", "Prioritaire"],
    verdicts: [
      "Excellent résultat. Continuez à travailler les sous-domaines les plus faibles avec de nouveaux scénarios.",
      "Bonne base, mais pas encore tout à fait prêt pour l’examen. Travaillez d’abord les domaines orange et rouges.",
      "Score encore insuffisant pour tenter AB-900 sereinement. Donnez la priorité aux domaines les moins bien notés.",
      "Il est encore trop tôt pour l’examen. Consolidez chaque domaine avec Microsoft Learn et des exercices pratiques.",
    ],
    advice: [
      "Vous maîtrisez bien {domain}. Entretenez ce niveau avec deux ou trois scénarios par semaine.",
      "Vous y êtes presque. Travaillez surtout : {focus}.",
      "Ce domaine limite votre score. Réalisez des exercices ciblés sur : {focus}.",
      "Commencez par ce domaine clé ({weight}). Utilisez Microsoft Learn et des exercices pratiques sur : {focus}.",
    ],
    domains: {
      core: { label: "Fonctions et objets essentiels de Microsoft 365", short: "Core", focus: ["Licences & centre d’administration M365", "Objets Exchange, SharePoint et Teams", "Zero Trust, Entra, CA, SSO & MFA", "Defender XDR, PIM, inscriptions d’apps & journaux d’audit"] },
      governance: { label: "Protection des données & gouvernance", short: "Governance", focus: ["Purview IP, DLP, IRM, CC, DSPM for AI & DLM", "Étiquettes de sensibilité, classification & rétention", "Accès aux données Copilot & IA responsable", "Compliance Manager, Data Explorer & surpartage"] },
      copilot: { label: "Administration de base de Copilot & agents", short: "Copilot", focus: ["Copilot vs agents, licence vs PAYG", "Fonctions, Researcher, Analyst & agents personnalisés", "Licences, politiques de facturation & Analytics", "Gestion des invites & accès agents via M365 + Power Platform"] },
    },
  },
  en: {
    skip: "Skip to content",
    system: "Practice system online",
    kicker: "Copilot and Agent Administration Fundamentals",
    practiceTest: "Practice test",
    intro: "Test your knowledge with realistic scenarios covering Microsoft 365 core features, Purview governance, and Copilot/agent administration.",
    start: "Start the test",
    studyGuide: "Official study guide",
    setup: "Test setup",
    session: "Session",
    questions: "Questions",
    format: "Format",
    formatValue: "Multiple choice",
    feedback: "Feedback",
    feedbackValue: "Instant",
    report: "Report",
    reportValue: "By domain",
    missionMap: "Exam domains",
    disclaimer: "Independent practice test, not affiliated with Microsoft.",
    scenario: "Scenario",
    next: "Next",
    result: "View results",
    analysisComplete: "Analysis complete",
    totalScore: "Total score",
    perDomain: "By exam domain",
    domainLede: "Start with your weakest domain. That is where you can gain points fastest.",
    improvePlan: "Improvement plan",
    missed: "Missed questions",
    retry: "Try again",
    footer: "AB-900 practice test · unofficial exam questions",
    question: "Question",
    correct: "Correct.",
    incorrect: "Not quite.",
    correctCount: "correct",
    weight: "Exam weight",
    priority: "Priority",
    maintain: "Maintain",
    explanation: "Explanation:",
    noneMissed: "No missed questions—nicely done.",
    bands: ["Strong", "Almost ready", "Needs work", "Priority"],
    verdicts: [
      "Strong result. Keep the weaker subdomains sharp with fresh scenarios.",
      "A good foundation, but not exam-ready yet. Work on the orange and red domains first.",
      "Not yet a comfortable AB-900 score. Prioritize the lowest-scoring domains.",
      "It is still too early for the exam. Build a solid foundation in each domain with Microsoft Learn and practical exercises.",
    ],
    advice: [
      "You are strong in {domain}. Keep it fresh with two or three scenarios each week.",
      "Almost there. Focus your practice on: {focus}.",
      "This domain is holding back your score. Complete targeted practical exercises on: {focus}.",
      "Address this first. It is a core domain ({weight}). Start with Microsoft Learn and practical exercises on: {focus}.",
    ],
    domains: {
      core: { label: "Core features & objects of Microsoft 365", short: "Core", focus: ["Licenses & M365 admin center", "Exchange, SharePoint and Teams objects", "Zero Trust, Entra, CA, SSO & MFA", "Defender XDR, PIM, app registrations & audit logs"] },
      governance: { label: "Data protection & governance", short: "Governance", focus: ["Purview IP, DLP, IRM, CC, DSPM for AI & DLM", "Sensitivity labels, classification & retention", "Copilot data access & responsible AI", "Compliance Manager, Data Explorer & oversharing"] },
      copilot: { label: "Basic Copilot & agent admin tasks", short: "Copilot", focus: ["Copilot vs agents, license vs PAYG", "Features, Researcher, Analyst & custom agents", "Licenses, billing policies & Analytics", "Prompt management & agent access via M365 + Power Platform"] },
    },
  },
};

const els = {
  start: document.getElementById("view-start"),
  quiz: document.getElementById("view-quiz"),
  results: document.getElementById("view-results"),
  meta: document.getElementById("exam-meta"),
  chips: document.getElementById("domain-chips"),
  qCount: document.getElementById("q-count"),
  btnStart: document.getElementById("btn-start"),
  btnNext: document.getElementById("btn-next"),
  btnRetry: document.getElementById("btn-retry"),
  progressLabel: document.getElementById("progress-label"),
  progressDomain: document.getElementById("progress-domain"),
  progressBar: document.getElementById("progress-bar"),
  number: document.getElementById("q-number"),
  topic: document.getElementById("q-topic"),
  stem: document.getElementById("q-stem"),
  choices: document.getElementById("q-choices"),
  explain: document.getElementById("q-explain"),
  scorePct: document.getElementById("score-pct"),
  scoreFraction: document.getElementById("score-fraction"),
  scoreVerdict: document.getElementById("score-verdict"),
  domainBars: document.getElementById("domain-bars"),
  improveList: document.getElementById("improve-list"),
  missedList: document.getElementById("missed-list"),
};

const state = { items: [], index: 0, view: "start" };

function initialLanguage() {
  const requested = new URL(location.href).searchParams.get("lang")?.toLowerCase();
  return SUPPORTED_LANGUAGES.includes(requested) ? requested : "nl";
}

let language = initialLanguage();

function t(key) {
  return COPY[language][key] ?? COPY.nl[key] ?? key;
}

function domainFor(id) {
  return { ...DOMAINS[id], ...COPY[language].domains[id] };
}

function localizedQuestion(question) {
  const translation = QUESTION_TRANSLATIONS[language]?.[question.id];
  return translation ? { ...question, ...translation } : question;
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function prepareQuestions() {
  return shuffle(QUESTIONS).map((question) => {
    const order = shuffle(question.choices.map((_, index) => index));
    return { source: question, order, pick: null, revealed: false };
  });
}

function itemContent(item) {
  const question = localizedQuestion(item.source);
  return {
    ...question,
    choices: item.order.map((index) => question.choices[index]),
    answer: item.order.indexOf(question.answer),
  };
}

function show(view) {
  state.view = view;
  els.start.classList.toggle("is-hidden", view !== "start");
  els.quiz.classList.toggle("is-hidden", view !== "quiz");
  els.results.classList.toggle("is-hidden", view !== "results");
}

function band(pct) {
  if (pct >= 85) return { label: t("bands")[0], bar: "is-ok", advice: 0 };
  if (pct >= 70) return { label: t("bands")[1], bar: "is-mid", advice: 1 };
  if (pct >= 50) return { label: t("bands")[2], bar: "is-mid", advice: 2 };
  return { label: t("bands")[3], bar: "is-low", advice: 3 };
}

function format(template, values) {
  return Object.entries(values).reduce((text, [key, value]) => text.replace(`{${key}}`, value), template);
}

function adviceFor(domainId, pct) {
  const domain = domainFor(domainId);
  const level = band(pct);
  return format(t("advice")[level.advice], {
    domain: domain.short,
    weight: domain.weight,
    focus: domain.focus.slice(0, level.advice === 1 ? 2 : 4).join("; "),
  });
}

function applyStaticTranslations() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
  document.querySelector(".language-switcher").setAttribute("aria-label", language === "fr" ? "Langue" : language === "en" ? "Language" : "Taal");
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

function renderStart() {
  const counts = Object.fromEntries(Object.keys(DOMAINS).map((id) => [id, 0]));
  QUESTIONS.forEach((question) => { counts[question.domain] += 1; });
  els.qCount.textContent = String(QUESTIONS.length);
  els.meta.textContent = `${QUESTIONS.length} ${t("questions").toLowerCase()} · 3 ${language === "fr" ? "domaines" : language === "en" ? "domains" : "domeinen"}`;
  els.chips.innerHTML = Object.keys(DOMAINS)
    .map((id, index) => {
      const domain = domainFor(id);
      return `<li><b>0${index + 1}</b>${domain.label}<small>${counts[id]} ${t("questions").toLowerCase()} · ${domain.weight}</small></li>`;
    })
    .join("");
}

function renderQuestion() {
  const item = state.items[state.index];
  const question = itemContent(item);
  const total = state.items.length;
  const domain = domainFor(question.domain);

  els.progressLabel.textContent = `${t("question")} ${state.index + 1} / ${total}`;
  els.progressDomain.textContent = `${domain.short} · ${question.topic}`;
  els.progressBar.style.width = `${(state.index / total) * 100}%`;
  els.number.textContent = String(state.index + 1).padStart(2, "0");
  els.topic.textContent = `${domain.label} — ${question.topic}`;
  els.stem.textContent = question.stem;
  els.explain.classList.add("is-hidden");
  els.explain.textContent = "";
  els.btnNext.disabled = true;
  els.btnNext.querySelector("span").textContent = state.index === total - 1 ? t("result") : t("next");
  els.choices.innerHTML = "";

  question.choices.forEach((text, index) => {
    const label = document.createElement("label");
    label.className = "choice";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    const copy = document.createElement("span");
    copy.textContent = text;
    input.addEventListener("change", () => {
      if (item.revealed) return;
      item.pick = index;
      item.revealed = true;
      reveal(item);
    });
    label.append(input, copy);
    els.choices.append(label);
  });
  if (item.revealed) reveal(item);
}

function reveal(item) {
  const question = itemContent(item);
  const nodes = [...els.choices.querySelectorAll(".choice")];
  nodes.forEach((node, index) => {
    node.querySelector("input").disabled = true;
    if (index === question.answer) node.classList.add("is-correct");
    if (index === item.pick) {
      node.classList.add("is-selected");
      if (index !== question.answer) node.classList.add("is-wrong");
    }
  });
  const correct = item.pick === question.answer;
  els.explain.classList.remove("is-hidden");
  els.explain.classList.toggle("is-wrong-exp", !correct);
  els.explain.textContent = `${correct ? t("correct") : t("incorrect")} ${question.explain}`;
  els.btnNext.disabled = false;
  els.progressBar.style.width = `${((state.index + 1) / state.items.length) * 100}%`;
}

function computeDomainStats() {
  const stats = Object.fromEntries(Object.keys(DOMAINS).map((id) => [id, { correct: 0, total: 0 }]));
  state.items.forEach((item) => {
    const question = itemContent(item);
    stats[question.domain].total += 1;
    if (item.pick === question.answer) stats[question.domain].correct += 1;
  });
  return stats;
}

function renderResults() {
  const total = state.items.length;
  const correct = state.items.filter((item) => item.pick === itemContent(item).answer).length;
  const pct = Math.round((correct / total) * 100);
  const stats = computeDomainStats();
  const verdictIndex = pct >= 85 ? 0 : pct >= 70 ? 1 : pct >= 50 ? 2 : 3;

  els.scorePct.textContent = String(pct);
  els.scoreFraction.textContent = `${correct} / ${total} ${t("correctCount")}`;
  els.scoreVerdict.textContent = t("verdicts")[verdictIndex];

  const ranked = Object.entries(stats)
    .map(([id, value]) => {
      const score = value.total ? Math.round((value.correct / value.total) * 100) : 0;
      return { id, ...value, score, level: band(score) };
    })
    .sort((a, b) => a.score - b.score);

  els.domainBars.innerHTML = ranked.map((row) => {
    const domain = domainFor(row.id);
    return `<li>
      <div class="domain-bar-head"><span>${domain.label}</span><span>${row.correct}/${row.total} · ${row.score}% · ${row.level.label}</span></div>
      <div class="bar ${row.level.bar}"><i style="width:${row.score}%"></i></div>
      <p class="domain-note">${t("weight")} ${domain.weight}</p>
    </li>`;
  }).join("");

  els.improveList.innerHTML = ranked.map((row, index) => {
    const domain = domainFor(row.id);
    return `<li>
      <span class="prio">${row.score < 70 ? `${t("priority")} ${index + 1}` : t("maintain")}</span>
      <strong>${domain.label}</strong>
      <p>${adviceFor(row.id, row.score)}</p>
    </li>`;
  }).join("");

  const missed = state.items.filter((item) => item.pick !== itemContent(item).answer);
  els.missedList.innerHTML = !missed.length
    ? `<p class="section-lede">${t("noneMissed")}</p>`
    : missed.map((item) => {
      const question = itemContent(item);
      const domain = domainFor(question.domain);
      return `<article class="missed-item">
        <h3>${domain.short} · ${question.topic}</h3>
        <p>${question.stem}</p>
        <p class="explanation"><strong>${t("explanation")}</strong> ${question.explain}</p>
      </article>`;
    }).join("");
}

function changeLanguage(nextLanguage) {
  if (!SUPPORTED_LANGUAGES.includes(nextLanguage) || nextLanguage === language) return;
  language = nextLanguage;
  applyStaticTranslations();
  renderStart();
  if (state.view === "quiz") renderQuestion();
  if (state.view === "results") renderResults();
}

function startExam() {
  state.items = prepareQuestions();
  state.index = 0;
  show("quiz");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-year]").forEach((node) => { node.textContent = String(new Date().getFullYear()); });
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => changeLanguage(button.dataset.language));
});
els.btnStart.addEventListener("click", startExam);
els.btnRetry.addEventListener("click", startExam);
els.btnNext.addEventListener("click", () => {
  if (state.index >= state.items.length - 1) {
    show("results");
    renderResults();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  state.index += 1;
  renderQuestion();
});

applyStaticTranslations();
renderStart();
