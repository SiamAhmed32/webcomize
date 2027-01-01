/**
 * Small page behaviours. Nothing here is needed to see the content: every section is complete
 * without it, and the scroll effects live in CSS. Uses event delegation, so pages can come and go.
 */
const $ = <T extends HTMLElement>(q: string, root: ParentNode = document) => root.querySelector<T>(q);
const $$ = <T extends HTMLElement>(q: string, root: ParentNode = document) => [...root.querySelectorAll<T>(q)];

const setMenu = (open: boolean) => {
  const menu = $<HTMLDialogElement>("#menu");
  if (!menu || menu.open === open) return;
  if (open) menu.showModal(); else menu.close();
  $("[data-menu]")?.setAttribute("aria-expanded", String(open));
  document.documentElement.style.overflow = open ? "clip" : "";
};

const showWork = (target: EventTarget | null) => {
  const link = (target as HTMLElement | null)?.closest?.<HTMLElement>("[data-view]");
  if (!link) return;
  const box = link.closest(".mwork");
  if (box) $$(".mview img", box).forEach((img, i) => img.classList.toggle("on", String(i) === link.dataset.view));
};

/** A thin scrollbar over the page. The browser's own is hidden by the same media query in site.css. */
function scrollbar(signal: AbortSignal) {
  if (!matchMedia("(scripting: enabled) and (hover: hover) and (pointer: fine) and (forced-colors: none)").matches) return;
  const page = document.documentElement, bar = document.createElement("div"), thumb = document.createElement("i");
  bar.className = "bar"; bar.setAttribute("aria-hidden", "true"); bar.append(thumb); document.body.append(bar);
  let size = 0, grab = 0;
  const draw = () => {
    const view = innerHeight, full = page.scrollHeight;
    bar.hidden = full <= view + 1;
    size = Math.max(44, (view * view) / full);
    thumb.style.height = `${size}px`;
    thumb.style.transform = `translateY(${(scrollY / Math.max(1, full - view)) * (view - size)}px)`;
  };
  const move = (y: number) => scrollTo({ top: ((y - grab) / (innerHeight - size)) * (page.scrollHeight - innerHeight), behavior: "instant" });
  bar.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    e.preventDefault();
    grab = e.target === thumb ? e.clientY - thumb.getBoundingClientRect().top : size / 2;
    bar.setPointerCapture(e.pointerId); bar.classList.add("drag"); move(e.clientY);
  });
  bar.addEventListener("pointermove", (e) => { if (bar.hasPointerCapture(e.pointerId)) move(e.clientY); });
  bar.addEventListener("lostpointercapture", () => bar.classList.remove("drag"));
  addEventListener("scroll", draw, { signal, passive: true });
  addEventListener("resize", draw, { signal });
  const watch = new ResizeObserver(draw);
  watch.observe(document.body);
  signal.addEventListener("abort", () => { watch.disconnect(); bar.remove(); });
  draw();
}

/** The round play button runs after the mouse over the showreel. */
const followReel = (e: PointerEvent) => {
  const reel = $(".showreel");
  if (!reel || e.pointerType !== "mouse") return;
  const over = reel.contains(e.target as Node);
  reel.classList.toggle("on", over);
  if (!over) return;
  const box = reel.getBoundingClientRect();
  reel.style.setProperty("--x", `${e.clientX - box.left}px`);
  reel.style.setProperty("--y", `${e.clientY - box.top}px`);
};

/** The film again, large and with controls, on top of the page. */
const openReel = (film: HTMLVideoElement) => {
  const box = document.createElement("dialog"), close = document.createElement("button"), big = film.cloneNode() as HTMLVideoElement;
  box.className = "reel-box"; box.setAttribute("aria-label", "Showreel");
  close.type = "button"; close.textContent = "Close";
  big.removeAttribute("data-film"); big.removeAttribute("aria-hidden"); big.controls = true; big.muted = true; big.currentTime = film.currentTime;
  box.append(close, big); document.body.append(box);
  box.addEventListener("click", (e) => { if (e.target !== big) box.close(); });
  box.addEventListener("close", () => { box.remove(); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) film.play().catch(() => {}); });
  film.pause(); box.showModal(); document.documentElement.style.overflow = "clip"; big.play().catch(() => {});
};

export function enhance() {
  const stop = new AbortController(), on = { signal: stop.signal };
  let last = scrollY;
  scrollbar(stop.signal);
  document.addEventListener("pointermove", followReel, { ...on, passive: true });

  addEventListener("scroll", () => {
    const y = scrollY;
    if (Math.abs(y - last) < 8 && y > 8) return;
    $(".top")?.classList.toggle("up", y > last && y > innerHeight * 0.6);
    last = y;
  }, { ...on, passive: true });

  document.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t.closest("[data-menu]")) return setMenu(true);
    if (t.closest("[data-close], #menu a")) return setMenu(false);

    const film = t.closest(".showreel")?.querySelector("video");
    if (film) return openReel(film);

    // Arrows of a sideways list
    const arrow = t.closest<HTMLElement>("[data-go]");
    if (arrow) {
      const rail = document.getElementById(arrow.dataset.rail ?? ""), card = rail?.firstElementChild;
      if (rail && card) rail.scrollBy({ left: Number(arrow.dataset.go) * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
      return;
    }

    // Approve or change the sample AI record
    const answer = t.closest<HTMLButtonElement>("[data-say]");
    if (answer) {
      const box = answer.closest(".ai-rec"), state = box && $("[role=status]", box);
      if (box && state) { state.textContent = answer.dataset.say ?? ""; $$<HTMLButtonElement>("button", box).forEach((b) => (b.disabled = true)); }
    }
  }, on);

  document.addEventListener("pointerover", (e) => showWork(e.target), on);
  document.addEventListener("focusin", (e) => showWork(e.target), on);
  document.addEventListener("close", () => { document.documentElement.style.overflow = ""; }, { ...on, capture: true });
  return () => stop.abort();
}

/** Films play only while they are on screen. */
export function onPage() {
  setMenu(false);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const watch = new IntersectionObserver((list) => list.forEach(({ target, isIntersecting }) => {
    const film = target as HTMLVideoElement;
    if (isIntersecting && !calm) film.play().catch(() => {}); else film.pause();
  }));
  $$("video[data-film]").forEach((v) => watch.observe(v));
  const pages = new IntersectionObserver((list) => list.forEach((e) => e.target.classList.toggle("go", e.isIntersecting)));
  $$(".vp").forEach((v) => pages.observe(v));
  return () => { watch.disconnect(); pages.disconnect(); };
}
