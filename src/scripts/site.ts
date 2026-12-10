// Page behaviour (R-103: own small script instead of a framework):
// age tabs + age map, hero ruler links, booking hint, popover menu, mobile booking bar, footer year.
// Everything works as plain anchors without JS: panels are all visible, the bar stays hidden.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- hero ruler: drop the one-time growth animation once it has played ---------- */
const ruler = document.querySelector<HTMLElement>(".ruler");
if (ruler) window.setTimeout(() => ruler.classList.add("is-done"), reduce ? 0 : 1300);

/* ---------- age tabs ---------- */
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>(".age-tab"));
const panels = Array.from(document.querySelectorAll<HTMLElement>(".age-panel"));
const bars = Array.from(document.querySelectorAll<HTMLElement>(".map-bar"));
const hint = document.getElementById("zapys-hint");
const defaultHint = hint?.textContent ?? "";
const ageLabel = (id: string) => `${id.replace("-", "–")} років`;

function selectAge(id: string, focus = false) {
  const tab = tabs.find((t) => t.dataset.age === id);
  if (!tab) return;
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
  }
  for (const p of panels) {
    const on = p.dataset.age === id;
    if (on && p.hidden) {
      p.hidden = false;
      if (!reduce) {
        p.classList.remove("is-entering");
        void p.offsetWidth; // restart the crossfade
        p.classList.add("is-entering");
      }
    } else if (!on) {
      p.hidden = true;
      p.classList.remove("is-entering");
    }
  }
  for (const b of bars) {
    const levels = (b.dataset.levels ?? "").split(" ");
    b.classList.toggle("is-dim", !levels.includes(id));
  }
  if (hint) hint.textContent = `Скажіть: дитині ${ageLabel(id)} — підберемо групу і час пробного заняття.`;
  if (focus) tab.focus();
}

if (tabs.length) {
  document.documentElement.classList.add("has-tabs");
  for (const p of panels) p.hidden = p.dataset.initial !== "true";
  selectAge(tabs[0].dataset.age ?? "8-9");
  if (hint) hint.textContent = defaultHint;

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectAge(t.dataset.age ?? ""));
    t.addEventListener("keydown", (e) => {
      let next = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next < 0) return;
      e.preventDefault();
      selectAge(tabs[next].dataset.age ?? "", true);
    });
  });
}

/* hero ruler: the level link jumps to #programs and opens that age */
document.querySelectorAll<HTMLAnchorElement>(".level-bar[data-age]").forEach((a) => {
  a.addEventListener("click", () => selectAge(a.dataset.age ?? ""));
});

/* "Записатися на пробне" in a programme row fills the booking hint */
document.querySelectorAll<HTMLAnchorElement>("a[data-program]").forEach((a) => {
  a.addEventListener("click", () => {
    if (!hint) return;
    const age = a.dataset.age ? ageLabel(a.dataset.age) : "";
    hint.textContent = `Скажіть: дитині ${age}, цікавить «${a.dataset.program}» — підберемо групу і час пробного заняття.`;
  });
});

/* ---------- menu (popover works without JS; here we close it on anchor click) ---------- */
const menu = document.getElementById("menu") as (HTMLElement & { hidePopover?: () => void }) | null;
if (menu) {
  menu.querySelectorAll<HTMLAnchorElement>("[data-close-menu]").forEach((a) =>
    a.addEventListener("click", () => menu.hidePopover?.()),
  );
  menu.addEventListener("toggle", (e) => {
    const open = (e as Event & { newState?: string }).newState === "open";
    document.documentElement.classList.toggle("menu-open", open);
  });
}

/* ---------- mobile booking bar: after the first screen, hidden over #zapys ---------- */
const bar = document.querySelector<HTMLElement>(".mobile-bar");
const hero = document.getElementById("hero");
const zapys = document.getElementById("zapys");
if (bar && hero && "IntersectionObserver" in window) {
  let heroVisible = true;
  let zapysVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !zapysVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  if (zapys) new IntersectionObserver(([e]) => { zapysVisible = e.isIntersecting; update(); }).observe(zapys);
}

/* ---------- footer year (R-010) ---------- */
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

export {};
