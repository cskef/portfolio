import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/manrope";
import "./styles.css";

import { initI18n, t } from "./i18n";
import { initTheme } from "./theme";
import { createMascot } from "./mascot";
import { initShowcases } from "./showcase";
import { initPlayground } from "./playground";

initI18n();
initTheme();

/* ---------- mascottes décoratives (hero, passion, contact) ---------- */
const mascots = [...document.querySelectorAll<HTMLElement>("[data-mascot]")].map((host) =>
  createMascot(host, { label: t("mascot.label"), dynamic: host.hasAttribute("data-roamer") }),
);

/* ---------- bandeau « passion » : Frankeye suit le curseur en restant dans le rectangle ---------- */
const roamArea = document.querySelector<HTMLElement>("[data-roam]");
const roamer = roamArea?.querySelector<HTMLElement>("[data-roamer]");
if (roamArea && roamer) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pos = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0, visible = false;

  const bounds = () => ({
    maxX: roamArea.clientWidth - roamer.offsetWidth,
    maxY: roamArea.clientHeight - roamer.offsetHeight,
  });
  // Départ : coin haut gauche, légèrement décalé
  const start = () => {
    pos.x = pos.tx = 24;
    pos.y = pos.ty = 20;
    roamer.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
  };

  const tick = () => {
    const k = reduce ? 1 : 0.035; // suivi lent et doux
    pos.x += (pos.tx - pos.x) * k;
    pos.y += (pos.ty - pos.y) * k;
    roamer.style.transform = `translate(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px)`;
    const moving = Math.abs(pos.tx - pos.x) + Math.abs(pos.ty - pos.y) > 0.2;
    raf = moving && visible ? requestAnimationFrame(tick) : 0;
  };

  addEventListener("pointermove", (e) => {
    if (!visible) return;
    const r = roamArea.getBoundingClientRect();
    const { maxX, maxY } = bounds();
    // la cible est le curseur, ramené à l'intérieur du rectangle
    pos.tx = Math.max(0, Math.min(maxX, e.clientX - r.left - roamer.offsetWidth / 2));
    pos.ty = Math.max(0, Math.min(maxY, e.clientY - r.top - roamer.offsetHeight / 2));
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(roamArea);
  addEventListener("resize", () => {
    const { maxX, maxY } = bounds();
    pos.tx = Math.min(pos.tx, maxX);
    pos.ty = Math.min(pos.ty, maxY);
    if (!raf) raf = requestAnimationFrame(tick);
  });
  start();
}
document.addEventListener("fk:lang", () => mascots.forEach((m) => m.setLabel(t("mascot.label"))));

initShowcases();
initPlayground();

/* ---------- compétences : on double chaque liste pour une boucle sans couture ---------- */
document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((list) => {
  const clone = list.cloneNode(true) as HTMLElement;
  clone.setAttribute("aria-hidden", "true");
  clone.removeAttribute("data-marquee");
  list.after(clone);
});
// Les clones doivent suivre la langue, comme les originaux
document.addEventListener("fk:lang", () => {
  document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((list) => {
    const clone = list.nextElementSibling;
    if (clone) clone.innerHTML = list.innerHTML;
  });
});

/* ---------- apparitions au défilement ---------- */
const reveal = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      reveal.unobserve(e.target);
    }),
  { rootMargin: "0px 0px -8% 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

/* ---------- navigation : section courante ---------- */
const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-spy]")];
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = `#${e.target.id}`;
      links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === id)));
    }),
  { rootMargin: "-45% 0px -50% 0px" },
);
["parcours", "projets", "competences", "contact"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) spy.observe(el);
});
// De retour sur le hero, aucun lien n'est actif
const hero = document.querySelector("main > section");
if (hero) spy.observe(hero);

/* ---------- copie de l'adresse e-mail ---------- */
const emailBtn = document.getElementById("email-copy");
const hint = emailBtn?.querySelector<HTMLElement>("[data-copy-hint]");
emailBtn?.addEventListener("click", async () => {
  if (!hint) return;
  try {
    await navigator.clipboard.writeText("kefra.ck@gmail.com");
    hint.textContent = t("contact.copied");
  } catch {
    location.href = "mailto:kefra.ck@gmail.com";
  }
  setTimeout(() => (hint.textContent = t("contact.copy")), 1800);
});
