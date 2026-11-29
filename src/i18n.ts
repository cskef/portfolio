export type Lang = "fr" | "en";
type Entry = Record<Lang, string>;

export const DICT: Record<string, Entry> = {
  "meta.title": { fr: "Frank KEYANYEM — Portfolio", en: "Frank KEYANYEM — Portfolio" },
  "meta.description": {
    fr: "Portfolio de Frank KEYANYEM, élève-ingénieur en double diplôme ENSPY / INP Toulouse N7 : des systèmes qui restaurent l'équilibre humain.",
    en: "Portfolio of Frank KEYANYEM, dual-degree engineering student at ENSPY / INP Toulouse N7: systems that restore human balance.",
  },

  "nav.skip": { fr: "Aller au contenu", en: "Skip to content" },
  "nav.label": { fr: "Sections", en: "Sections" },
  "nav.path": { fr: "Parcours", en: "Education" },
  "nav.projects": { fr: "Projets", en: "Projects" },
  "nav.skills": { fr: "Compétences", en: "Skills" },
  "nav.contact": { fr: "Contact", en: "Contact" },
  "nav.cv": { fr: "CV", en: "Resume" },
  "nav.lang": { fr: "Changer de langue", en: "Change language" },
  "nav.theme": { fr: "Changer de thème", en: "Change theme" },

  "hero.status": { fr: "À la recherche d'un stage", en: "Looking for an internship" },
  "hero.title": {
    fr: 'Je conçois des systèmes qui restaurent <em class="hl">l\'équilibre humain.</em>',
    en: 'I build systems that restore <em class="hl">human balance.</em>',
  },
  "hero.sub": {
    fr: "Élève-ingénieur en systèmes logiciels et intelligence artificielle, je m'intéresse à la compréhension de l'humain et à son équilibre psychologique. Je suis convaincu que la technologie peut, au-delà de l'usage, rendre l'humain plus heureux.",
    en: "A software systems and artificial intelligence engineering student, I am drawn to understanding people and their psychological well-being. I am convinced that technology can go beyond usefulness and make people happier.",
  },
  "hero.explore": { fr: "Explorer les projets", en: "Explore the projects" },
  "hero.f1k": { fr: "Formation", en: "Education" },
  "hero.f1v": { fr: "Double diplôme ENSPY × N7", en: "Dual degree ENSPY × N7" },
  "hero.f2k": { fr: "Domaines", en: "Fields" },
  "hero.f2v": { fr: "IA & systèmes logiciels", en: "AI & software systems" },
  "hero.f3k": { fr: "Basé à", en: "Based in" },
  "path.heading": { fr: "Deux écoles, un même cap", en: "Two schools, one direction" },
  "projects.heading": { fr: "Ce que j'ai construit", en: "What I have built" },
  "skills.heading": { fr: "Outils et qualités", en: "Tools and strengths" },
  "play.eyebrow": { fr: "Interlude", en: "Interlude" },
  "footer.top": { fr: "Retour en haut", en: "Back to top" },
  "hero.photoAlt": { fr: "Portrait de Frank KEYANYEM", en: "Portrait of Frank KEYANYEM" },

  "path.title": { fr: "Parcours", en: "Education" },
  "path1.date": { fr: "Sept 2026 – en cours", en: "Sept 2026 – present" },
  "path1.title": { fr: "Ingénieur en Systèmes Logiciels", en: "Engineering degree in Software Systems" },
  "path1.desc": { fr: "Double diplôme, spécialisation systèmes logiciels.", en: "Dual degree, software systems specialization." },
  "path1.link": { fr: "Site web de l'N7", en: "N7 website" },
  "path1.alt": { fr: "Frank KEYANYEM devant l'entrée de l'ENSEEIHT, à Toulouse", en: "Frank KEYANYEM in front of the ENSEEIHT entrance in Toulouse" },
  "path2.country": { fr: "Cameroun", en: "Cameroon" },
  "path2.date": { fr: "Sept 2022 – en cours", en: "Sept 2022 – present" },
  "path2.title": { fr: "Ingénieur en Art & Intelligence Artificielle", en: "Engineering degree in Art & Artificial Intelligence" },
  "path2.desc": {
    fr: "4ᵉ au concours national d'entrée (plus de 1 500 candidats).",
    en: "Ranked 4th in the national entrance exam (1,500+ candidates).",
  },
  "path2.link": { fr: "Site web de l'ENSPY", en: "ENSPY website" },
  "path2.alt": {
    fr: "Bâtiment de l'École Nationale Supérieure Polytechnique de Yaoundé",
    en: "Building of the National Advanced School of Engineering of Yaoundé",
  },

  "passion.title": { fr: "L'humain, ma passion", en: "People are my passion" },
  "passion.quote": {
    fr: "Un système accompli est un système utile à son utilisateur final, et qui simplifie l'ensemble de ses tâches.",
    en: "A successful system is one that truly serves its end user and makes every one of their tasks simpler.",
  },

  "projects.title": { fr: "Projets", en: "Projects" },
  "projects.all": { fr: "Tous mes dépôts GitHub", en: "All my GitHub repositories" },
  "project.see": { fr: "Voir le projet", en: "View the project" },
  "p1.name": { fr: "Système de recommandation", en: "Recommender system" },
  "p1.desc": {
    fr: "Recommander des films avec un réseau de neurones sur graphe (LightGCN) : graphe biparti utilisateurs–films issu de MovieLens, perte BPR, évaluation Recall@K et NDCG@K.",
    en: "Recommending movies with a graph neural network (LightGCN): a bipartite user–movie graph built from MovieLens, BPR loss, evaluated with Recall@K and NDCG@K.",
  },
  "p1.alt": { fr: "Démonstration du système de recommandation LightGCN", en: "Demo of the LightGCN recommender system" },
  "p2.desc": {
    fr: "Compter les personnes sur une photo, en un clic et sans cloud : YOLOv8 Nano exécuté en local derrière une API Flask, avec import d'image ou capture caméra.",
    en: "Counting the people in a photo in one click, with no cloud: YOLOv8 Nano runs locally behind a Flask API, from an uploaded image or a camera capture.",
  },
  "p2.alt": { fr: "Démonstration de CountAI comptant les personnes sur une photo", en: "Demo of CountAI counting the people in a photo" },
  "p3.desc": {
    fr: "Détecter la leucémie aiguë lymphoblastique sur frottis sanguin par transfert d'apprentissage (DenseNet121, MobileNetV2) sur ALL-IDB2, avec des cartes Grad-CAM qui montrent où le modèle regarde. Prototype académique.",
    en: "Detecting acute lymphoblastic leukemia in blood smears with transfer learning (DenseNet121, MobileNetV2) on ALL-IDB2, with Grad-CAM maps showing where the model looks. Academic prototype.",
  },
  "p3.alt": { fr: "Démonstration de LLA Detector sur un frottis sanguin", en: "Demo of LLA Detector on a blood smear" },
  "p4.name": { fr: "Moteur de recherche visuelle", en: "Visual search engine" },
  "p4.desc": {
    fr: "Une photo de vêtement en entrée, les pièces les plus proches en sortie : embeddings ResNet-18 et MobileNetV2, recherche k-NN par similarité cosinus sur environ 5 000 images.",
    en: "A photo of a garment in, the closest items out: ResNet-18 and MobileNetV2 embeddings, k-NN search with cosine similarity over about 5,000 images.",
  },
  "p4.alt": { fr: "Démonstration du moteur de recherche visuelle de vêtements", en: "Demo of the clothing visual search engine" },
  "p5.desc": {
    fr: "Application mobile pédagogique en réalité augmentée : une carte du système solaire fait apparaître les planètes en orbite ; toucher une planète affiche ses données et lance un audio explicatif, puis un quiz teste les connaissances.",
    en: "Educational augmented-reality mobile app: a map of the solar system makes the planets appear in orbit; tapping a planet shows its data and plays an audio explanation, and a quiz tests what you learned.",
  },
  "p5.alt": {
    fr: "Solar System AR : explorer les planètes en 3D et tester ses connaissances",
    en: "Solar System AR: explore the planets in 3D and test your knowledge",
  },

  "play.title": { fr: "Jouez avec Frankeye", en: "Play with Frankeye" },
  "play.hint": {
    fr: "Attrapez-le, lancez-le contre les bords, cliquez pour le faire sursauter.",
    en: "Grab it, throw it against the walls, click to make it jump.",
  },
  "play.count": { fr: "réaction(s)", en: "reaction(s)" },
  "play.add": { fr: "Ajouter un Frankeye", en: "Add a Frankeye" },
  "play.reset": { fr: "Réinitialiser", en: "Reset" },
  "play.label": { fr: "Frankeye : faites-le glisser ou cliquez dessus", en: "Frankeye: drag it or click on it" },

  "mascot.label": { fr: "Frankeye, la mascotte : cliquez pour le faire réagir", en: "Frankeye, the mascot: click to make it react" },

  "skills.title": { fr: "Compétences", en: "Skills" },
  "skills.s1": { fr: "Écoute", en: "Active listening" },
  "skills.s2": { fr: "Deep learning", en: "Deep learning" },
  "skills.s3": { fr: "Empathie", en: "Empathy" },
  "skills.s4": { fr: "Vision par ordinateur", en: "Computer vision" },
  "skills.s5": { fr: "Travail en équipe", en: "Teamwork" },
  "skills.s6": { fr: "Optimisation", en: "Optimization" },
  "skills.s7": { fr: "Curiosité", en: "Curiosity" },
  "skills.s8": { fr: "Théorie des graphes", en: "Graph theory" },
  "skills.s9": { fr: "Rigueur", en: "Rigor" },
  "skills.s10": { fr: "Probabilités & statistiques", en: "Probability & statistics" },
  "skills.s11": { fr: "Conception centrée utilisateur", en: "User-centered design" },

  "contact.title": { fr: "Vous pouvez me contacter.", en: "Feel free to reach out." },
  "contact.copy": { fr: "Copier", en: "Copy" },
  "contact.copied": { fr: "Copié !", en: "Copied!" },
  "contact.cv": { fr: "CV (PDF)", en: "Resume (PDF)" },

  "footer.name": { fr: "Frank KEYANYEM · Toulouse", en: "Frank KEYANYEM · Toulouse" },
};

export const getLang = (): Lang => (document.documentElement.lang === "en" ? "en" : "fr");
export const t = (key: string, lang: Lang = getLang()) => DICT[key]?.[lang] ?? key;

export function applyLang(lang: Lang) {
  const root = document.documentElement;
  root.lang = lang;

  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const e = DICT[el.dataset.i18n!];
    if (e) el.textContent = e[lang];
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
    const e = DICT[el.dataset.i18nHtml!];
    if (e) el.innerHTML = e[lang];
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr!.split(":");
    const e = DICT[key];
    if (e) el.setAttribute(attr, e[lang]);
  });
  document.querySelectorAll<HTMLElement>("[data-lang-option]").forEach((opt) => {
    const on = opt.dataset.langOption === lang;
    opt.classList.toggle("bg-ink", on);
    opt.classList.toggle("text-page", on);
    opt.classList.toggle("text-muted", !on);
  });

  try { localStorage.setItem("fk-lang", lang); } catch {}
  document.dispatchEvent(new CustomEvent("fk:lang", { detail: lang }));
}

export function initI18n() {
  applyLang(getLang());
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLang(getLang() === "fr" ? "en" : "fr");
  });
}
