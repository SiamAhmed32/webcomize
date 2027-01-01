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

export function enhance() {
  const stop = new AbortController(), on = { signal: stop.signal };
  let last = scrollY;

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
