/**
 * Frankeye, la mascotte : la pupille suit le pointeur, l'œil cligne, s'endort,
 * se dilate au survol et réagit au clic. Port TypeScript de oeil.js.
 *
 * Ajouts par rapport à l'original :
 *  - `dynamic` : la position est remesurée à chaque image (mascotte qui se déplace) ;
 *  - `clickable` : désactive la gestion du clic quand l'hôte la prend en charge ;
 *  - la boucle d'animation s'arrête quand l'œil sort de l'écran.
 */

export interface MascotOptions {
  /** Couleur du globe. */
  color?: string;
  /** Largeur en px (la hauteur suit le ratio 210/224). */
  size?: number;
  /** Délai d'inactivité avant de s'endormir, en ms. */
  idle?: number;
  /** Remesure la position à chaque image (mascotte mobile). */
  dynamic?: boolean;
  /** Gère lui-même clic et clavier. */
  clickable?: boolean;
  /** Libellé accessible. */
  label?: string;
}

export interface Mascot {
  el: HTMLElement;
  poke(): void;
  setColor(c: string): void;
  setLabel(l: string): void;
  destroy(): void;
}

let uid = 0;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// Formes reprises du logo : globe légèrement irrégulier, paupière en amande dégradée, blanc arrondi, pupille.
const GLOBE = "M105 4C163 4 206 47 206 108C206 166 161 206 103 206C46 206 4 163 4 104C4 47 49 4 105 4Z";
const ALMOND = "M8 136C26 86 65 50 104 50C146 50 184 84 199 133L230 240L-20 240Z";
const WHITE = "M104 50C134 50 158 74 158 104C158 124 151 139 140 148C129 158 117 158 104 158C74 158 50 135 50 104C50 74 74 50 104 50Z";

const svg = (id: number) => `
<svg viewBox="0 0 210 224" aria-hidden="true" focusable="false">
  <defs>
    <clipPath id="m-clip-${id}"><path d="${GLOBE}"/></clipPath>
    <linearGradient id="m-alm-${id}" x1="0" y1="50" x2="0" y2="175" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#f2f2f2"/><stop offset=".45" stop-color="#5c5c5c"/><stop offset="1" stop-color="#000"/>
    </linearGradient>
    <linearGradient id="m-pup-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e6e6e6"/><stop offset=".32" stop-color="#111"/><stop offset="1" stop-color="#000"/>
    </linearGradient>
  </defs>
  <ellipse class="m-shadow" cx="105" cy="216" rx="62" ry="8"/>
  <g class="m-float"><g class="m-squish"><g class="m-body">
    <path class="m-globe" d="${GLOBE}"/>
    <g clip-path="url(#m-clip-${id})">
      <path class="m-almond" fill="url(#m-alm-${id})" d="${ALMOND}"/>
      <g class="m-iris">
        <path class="m-white" d="${WHITE}"/>
        <g class="m-pupil"><circle class="m-p" cx="104" cy="104" r="20" fill="url(#m-pup-${id})"/></g>
      </g>
      <rect class="m-lid m-lid-t" x="0" y="0" width="210" height="108"/>
      <rect class="m-lid m-lid-b" x="0" y="104" width="210" height="106"/>
      <path class="m-lash" d="M36 108Q105 140 174 108"/>
    </g>
  </g></g></g>
  <g class="m-zzz"><text x="170" y="40">z</text><text x="186" y="18" font-size="18">z</text></g>
</svg>`;

// Pointeur partagé par toutes les mascottes de la page
const mouse = { x: innerWidth / 2, y: innerHeight * 0.4, last: performance.now() };
let listening = false;
function listen() {
  if (listening) return;
  listening = true;
  const onMove = (e: PointerEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.last = performance.now();
  };
  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("pointerdown", onMove, { passive: true });
}

export function createMascot(host: HTMLElement, opts: MascotOptions = {}): Mascot {
  listen();
  const o = { color: "#1c1c1c", idle: 7000, dynamic: false, clickable: true, label: "Frankeye, la mascotte", ...opts };
  const id = ++uid;
  const root = document.createElement("div");
  root.className = "mascot";
  root.style.setProperty("--mascot", o.color);
  if (o.size) root.style.setProperty("--mascot-size", `${o.size}px`);
  root.innerHTML = svg(id);
  if (o.clickable) {
    root.tabIndex = 0;
    root.setAttribute("role", "button");
  } else {
    root.setAttribute("role", "img");
  }
  root.setAttribute("aria-label", o.label);
  host.appendChild(root);

  const q = <T extends Element>(s: string) => root.querySelector(s) as T;
  const body = q<SVGGElement>(".m-body");
  const almond = q<SVGPathElement>(".m-almond");
  const iris = q<SVGGElement>(".m-iris");
  const pupil = q<SVGGElement>(".m-pupil");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const s = { lx: 0, ly: 0, jx: 0, jy: 0, tilt: 0 };
  let raf = 0, blinkT = 0, sacT = 0, popT = 0, visible = true;
  let pokedAt = 0;
  let rect = root.getBoundingClientRect();

  const measure = () => { rect = root.getBoundingClientRect(); };
  const ro = new ResizeObserver(measure);
  ro.observe(root);
  addEventListener("scroll", measure, { passive: true });
  addEventListener("resize", measure);

  function frame(now: number) {
    if (o.dynamic) measure();
    const k = reduce ? 1 : 0.14;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.47;
    const asleep = now - Math.max(mouse.last, pokedAt) > o.idle;
    root.classList.toggle("is-sleep", asleep);

    // Regard : vecteur normalisé vers le pointeur, amplitude selon la distance, plus micro-saccades.
    const dx = mouse.x - cx, dy = mouse.y - cy;
    const d = Math.hypot(dx, dy) || 1;
    const m = asleep ? 0 : clamp(d / 280, 0, 1);
    s.lx = lerp(s.lx, clamp((dx / d) * m + s.jx, -1, 1), k);
    s.ly = lerp(s.ly, clamp((dy / d) * m + s.jy, -1, 1), k);
    s.tilt = lerp(s.tilt, s.lx * 5, k);

    pupil.setAttribute("transform", `translate(${s.lx * 25} ${s.ly * 23})`);
    iris.setAttribute("transform", `translate(${s.lx * 8} ${s.ly * 7})`);
    almond.setAttribute("transform", `translate(${s.lx * 3} ${s.ly * 3})`);
    body.setAttribute("transform", `rotate(${s.tilt} 105 206)`);
    raf = visible ? requestAnimationFrame(frame) : 0;
  }

  // Économise le processeur : rien ne tourne tant que l'œil est hors écran
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) { measure(); raf = requestAnimationFrame(frame); }
  });
  io.observe(root);

  function blink() {
    blinkT = window.setTimeout(() => {
      if (visible && !root.classList.contains("is-sleep")) {
        root.classList.add("is-blink");
        window.setTimeout(() => root.classList.remove("is-blink"), 140);
      }
      blink();
    }, 2400 + Math.random() * 3800);
  }

  // Quand le pointeur ne bouge plus, l'œil balaie un peu la pièce du regard.
  function saccade() {
    sacT = window.setTimeout(() => {
      if (!reduce && performance.now() - mouse.last > 1500) {
        s.jx = Math.random() * 0.5 - 0.25;
        s.jy = Math.random() * 0.36 - 0.18;
      } else {
        s.jx = s.jy = 0;
      }
      saccade();
    }, 900 + Math.random() * 1400);
  }

  function poke() {
    pokedAt = performance.now();
    root.classList.remove("is-pop", "is-sleep");
    void root.offsetWidth; // relance l'animation
    root.classList.add("is-pop");
    window.clearTimeout(popT);
    popT = window.setTimeout(() => {
      root.classList.add("is-blink");
      window.setTimeout(() => root.classList.remove("is-blink"), 120);
    }, 520);
    root.dispatchEvent(new CustomEvent("poke", { bubbles: true }));
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); poke(); }
  };
  const onEnter = () => root.classList.add("is-dilate");
  const onLeave = () => root.classList.remove("is-dilate");
  if (o.clickable) {
    root.addEventListener("click", poke);
    root.addEventListener("keydown", onKey);
  }
  root.addEventListener("pointerenter", onEnter);
  root.addEventListener("pointerleave", onLeave);

  raf = requestAnimationFrame(frame);
  blink();
  saccade();

  return {
    el: root,
    poke,
    setColor(c) { root.style.setProperty("--mascot", c); },
    setLabel(l) { root.setAttribute("aria-label", l); },
    destroy() {
      cancelAnimationFrame(raf);
      [blinkT, sacT, popT].forEach((t) => window.clearTimeout(t));
      ro.disconnect();
      io.disconnect();
      removeEventListener("scroll", measure);
      removeEventListener("resize", measure);
      root.remove();
    },
  };
}
