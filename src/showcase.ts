/**
 * Vitrine défilante (Parcours, Projets) : sur grand écran, le panneau reste épinglé
 * et le défilement fait passer d'un élément au suivant ; le rail central suit la progression.
 * Sur mobile, on choisit l'élément en le touchant.
 */
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function initShowcases() {
  const pinnedMQ = matchMedia("(min-width: 64rem) and (min-height: 34rem)");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll<HTMLElement>("[data-showcase]").forEach((sec) => {
    const items = [...sec.querySelectorAll<HTMLButtonElement>("[data-item]")];
    const details = [...sec.querySelectorAll<HTMLElement>("[data-detail]")];
    const media = [...sec.querySelectorAll<HTMLElement>("[data-media]")];
    const thumb = sec.querySelector<HTMLElement>("[data-thumb]");
    const n = items.length;
    let current = -1;

    const load = (el: HTMLElement) =>
      el.querySelectorAll<HTMLImageElement>("img[data-src]").forEach((img) => {
        img.src = img.dataset.src!;
        img.removeAttribute("data-src");
      });

    const setProgress = (p: number) => thumb?.style.setProperty("--p", p.toFixed(4));

    const activate = (i: number) => {
      if (i === current) return;
      current = i;
      items.forEach((b, k) => b.setAttribute("aria-current", String(k === i)));
      details.forEach((d, k) => {
        const off = k !== i;
        d.setAttribute("aria-hidden", String(off));
        d.inert = off;
      });
      media.forEach((m, k) => {
        m.classList.toggle("is-active", k === i);
        if (k === i) load(m);
      });
      // Précharge le suivant pour un enchaînement sans attente
      if (media[i + 1]) load(media[i + 1]);
    };

    const update = () => {
      if (!pinnedMQ.matches) return;
      const r = sec.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
      setProgress(p);
      activate(Math.min(n - 1, Math.floor(p * n)));
    };

    items.forEach((btn, k) =>
      btn.addEventListener("click", () => {
        if (pinnedMQ.matches) {
          const top = sec.getBoundingClientRect().top + scrollY;
          const span = sec.offsetHeight - innerHeight;
          scrollTo({ top: top + (span * (k + 0.5)) / n, behavior: reduce ? "auto" : "smooth" });
        } else {
          activate(k);
          setProgress(n > 1 ? k / (n - 1) : 0);
        }
      }),
    );

    activate(0);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    pinnedMQ.addEventListener("change", update);
    update();
  });
}
