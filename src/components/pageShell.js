import { el } from "../lib/dom.js";

export function pageShell({
  title,
  subtitle,
  heroSrc,
  heroAlt,
  content,
  kicker
}) {
  const topbar = el(
    "div",
    { class: "topbar" },
    el("a", { class: "topbar__back", href: "/" }, "< Home")
  );

  const heroImage = el("img", {
    class: "page-card__image",
    src: heroSrc,
    alt: heroAlt || ""
  });
  heroImage.addEventListener("error", () => {
    heroImage.classList.add("is-hidden");
    heroImage.parentElement?.classList.add("image-fallback");
  });

  const card = el("div", { class: "page-card" }, [
    el("div", { class: "page-card__kicker" }, kicker || "Alessia & Matteo"),
    el("h1", { class: "page-card__title" }, title),
    el("p", { class: "page-card__subtitle" }, subtitle),
    el("div", { class: "page-card__media" }, heroImage),
    el("div", { class: "page-card__content" }, content)
  ]);

  const footer = el(
    "footer",
    { class: "footer" },
    "Con amore, Alessia e Matteo"
  );

  return el("div", { class: "page-shell" }, [topbar, card, footer]);
}
