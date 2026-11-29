/**
 * Terrain de jeu : des mascottes soumises à la gravité, qui rebondissent sur les bords
 * et entre elles. On peut les attraper, les lancer, ou cliquer pour les faire sursauter.
 */
import { createMascot, type Mascot } from "./mascot";
import { t } from "./i18n";

interface Body {
  wrap: HTMLElement;
  m: Mascot;
  w: number;
  h: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  drag: boolean;
}

const MAX_BODIES = 6;
const GRAVITY = 2200; // px/s²
const BOUNCE = 0.62;
const AIR = 0.999;
const GROUND_FRICTION = 0.9; // par contact avec le sol

export function initPlayground() {
  const area = document.querySelector<HTMLElement>("[data-playground]");
  if (!area) return;
  const countEl = document.querySelector<HTMLElement>("[data-play-count]");
  const addBtn = document.querySelector<HTMLButtonElement>("[data-play-add]");
  const resetBtn = document.querySelector<HTMLButtonElement>("[data-play-reset]");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bodies: Body[] = [];
  let W = area.clientWidth, H = area.clientHeight;
  let pokes = 0, raf = 0, last = 0, visible = false;

  const bump = () => {
    pokes++;
    if (countEl) countEl.textContent = String(pokes);
  };

  function spawn(size: number, x?: number, y?: number) {
    const wrap = document.createElement("div");
    wrap.className = "body absolute left-0 top-0";
    area!.appendChild(wrap);
    const m = createMascot(wrap, { size, dynamic: true, clickable: false, label: t("play.label") });
    m.el.tabIndex = 0;
    m.el.setAttribute("role", "button");
    const h = (size * 224) / 210;
    const b: Body = {
      wrap, m, w: size, h,
      x: x ?? Math.random() * Math.max(1, W - size),
      y: y ?? -h,
      vx: (Math.random() - 0.5) * 500,
      vy: 0,
      drag: false,
    };
    bodies.push(b);
    bindPointer(b);
    m.el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        hop(b);
      }
    });
    place(b);
    if (addBtn) addBtn.disabled = bodies.length >= MAX_BODIES;
    wake();
    return b;
  }

  function hop(b: Body) {
    b.m.poke();
    b.vy = -900 - Math.random() * 300;
    b.vx += (Math.random() - 0.5) * 600;
    bump();
    wake();
  }

  function place(b: Body) {
    b.wrap.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
  }

  function bindPointer(b: Body) {
    let ox = 0, oy = 0, sx = 0, sy = 0, moved = 0;
    let lx = 0, ly = 0, lt = 0;

    b.wrap.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      b.wrap.setPointerCapture(e.pointerId);
      const r = area!.getBoundingClientRect();
      ox = e.clientX - r.left - b.x;
      oy = e.clientY - r.top - b.y;
      sx = lx = e.clientX;
      sy = ly = e.clientY;
      lt = performance.now();
      moved = 0;
      b.drag = true;
      b.vx = b.vy = 0;
      b.wrap.classList.add("is-dragging");
      b.wrap.style.zIndex = "2";
      wake();
    });

    b.wrap.addEventListener("pointermove", (e) => {
      if (!b.drag) return;
      const r = area!.getBoundingClientRect();
      b.x = Math.max(0, Math.min(W - b.w, e.clientX - r.left - ox));
      b.y = Math.max(-b.h * 0.5, Math.min(H - b.h, e.clientY - r.top - oy));
      const now = performance.now();
      const dt = Math.max(1, now - lt) / 1000;
      // vitesse lissée, utilisée au lâcher
      b.vx = b.vx * 0.5 + ((e.clientX - lx) / dt) * 0.5;
      b.vy = b.vy * 0.5 + ((e.clientY - ly) / dt) * 0.5;
      lx = e.clientX; ly = e.clientY; lt = now;
      moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
      place(b);
    });

    const release = (e: PointerEvent) => {
      if (!b.drag) return;
      b.drag = false;
      b.wrap.classList.remove("is-dragging");
      b.wrap.style.zIndex = "";
      if (b.wrap.hasPointerCapture(e.pointerId)) b.wrap.releasePointerCapture(e.pointerId);
      if (moved < 6) {
        hop(b);
      } else {
        const cap = 2600;
        b.vx = Math.max(-cap, Math.min(cap, b.vx));
        b.vy = Math.max(-cap, Math.min(cap, b.vy));
        if (Math.hypot(b.vx, b.vy) > 900) { b.m.poke(); bump(); }
      }
      wake();
    };
    b.wrap.addEventListener("pointerup", release);
    b.wrap.addEventListener("pointercancel", release);
  }

  function collide(a: Body, b: Body) {
    const ra = a.w * 0.46, rb = b.w * 0.46;
    const ax = a.x + a.w / 2, ay = a.y + a.h * 0.47;
    const bx = b.x + b.w / 2, by = b.y + b.h * 0.47;
    const dx = bx - ax, dy = by - ay;
    const d = Math.hypot(dx, dy) || 0.01;
    const overlap = ra + rb - d;
    if (overlap <= 0) return;
    const nx = dx / d, ny = dy / d;
    // séparation (les corps tenus ne bougent pas)
    const wa = a.drag ? 0 : b.drag ? 1 : 0.5;
    const wb = b.drag ? 0 : a.drag ? 1 : 0.5;
    a.x -= nx * overlap * wa; a.y -= ny * overlap * wa;
    b.x += nx * overlap * wb; b.y += ny * overlap * wb;
    // échange d'impulsion le long de la normale
    const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (rel > 0) return;
    const j = -(1 + BOUNCE) * rel / 2;
    if (!a.drag) { a.vx -= j * nx; a.vy -= j * ny; }
    if (!b.drag) { b.vx += j * nx; b.vy += j * ny; }
    if (Math.abs(rel) > 700) { a.m.poke(); b.m.poke(); }
  }

  function step(now: number) {
    const dt = Math.min(0.033, (now - last) / 1000 || 0);
    last = now;
    let moving = false;

    for (const b of bodies) {
      if (b.drag) { moving = true; continue; }
      b.vy += GRAVITY * dt;
      b.vx *= AIR;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx) * BOUNCE; }
      if (b.x > W - b.w) { b.x = W - b.w; b.vx = -Math.abs(b.vx) * BOUNCE; }
      if (b.y > H - b.h) {
        b.y = H - b.h;
        b.vy = -Math.abs(b.vy) * BOUNCE;
        if (Math.abs(b.vy) < 60) b.vy = 0;
        b.vx *= GROUND_FRICTION;
        if (Math.abs(b.vx) < 4) b.vx = 0;
      }
      if (b.y < -b.h) { b.y = -b.h; b.vy = Math.abs(b.vy) * BOUNCE; }
    }

    for (let i = 0; i < bodies.length; i++)
      for (let j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j]);

    for (const b of bodies) {
      place(b);
      const resting = b.y >= H - b.h - 0.5 && b.vx === 0 && b.vy === 0;
      if (!resting) moving = true;
    }

    // La boucle s'arrête quand tout est posé ou que le terrain n'est plus visible
    raf = moving && visible ? requestAnimationFrame(step) : 0;
  }

  function wake() {
    if (raf || !visible) return;
    last = performance.now();
    raf = requestAnimationFrame(step);
  }

  const sizeFor = () => (W < 520 ? 80 : 104);

  function reset() {
    bodies.splice(0).forEach((b) => { b.m.destroy(); b.wrap.remove(); });
    pokes = 0;
    if (countEl) countEl.textContent = "0";
    const s = sizeFor();
    // Sans animation, on dépose l'œil directement au sol
    spawn(s, (W - s) / 2, reduce ? H - (s * 224) / 210 : undefined);
  }

  addBtn?.addEventListener("click", () => {
    if (bodies.length < MAX_BODIES) spawn(sizeFor() * (0.55 + Math.random() * 0.3));
  });
  resetBtn?.addEventListener("click", reset);

  new ResizeObserver(() => {
    W = area.clientWidth;
    H = area.clientHeight;
    for (const b of bodies) {
      b.x = Math.min(b.x, Math.max(0, W - b.w));
      b.y = Math.min(b.y, H - b.h);
    }
    wake();
  }).observe(area);

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) wake();
  }).observe(area);

  document.addEventListener("fk:lang", () => bodies.forEach((b) => b.m.setLabel(t("play.label"))));

  reset();
}
