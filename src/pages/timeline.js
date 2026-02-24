import { el } from "../lib/dom.js";
import { pageShell } from "../components/pageShell.js";

export function timelinePage() {
  const content = el("div", { class: "page-content" }, [
    el("div", { class: "timeline" }, [
      el("div", { class: "timeline__item" }, [
        el("span", { class: "timeline__time" }, "16:00"),
        el("div", { class: "timeline__desc" }, "Accoglienza e benvenuto nel giardino.")
      ]),
      el("div", { class: "timeline__item" }, [
        el("span", { class: "timeline__time" }, "16:30"),
        el("div", { class: "timeline__desc" }, "Cerimonia sotto i rami di ulivo.")
      ]),
      el("div", { class: "timeline__item" }, [
        el("span", { class: "timeline__time" }, "18:00"),
        el("div", { class: "timeline__desc" }, "Aperitivo botanico e musica soft.")
      ]),
      el("div", { class: "timeline__item" }, [
        el("span", { class: "timeline__time" }, "20:00"),
        el("div", { class: "timeline__desc" }, "Cena conviviale sotto le luci sospese.")
      ]),
      el("div", { class: "timeline__item" }, [
        el("span", { class: "timeline__time" }, "22:30"),
        el("div", { class: "timeline__desc" }, "Taglio torta e brindisi finale.")
      ])
    ])
  ]);

  return pageShell({
    title: "Timeline",
    subtitle: "Una scaletta dolce per accompagnare ogni momento.",
    heroSrc: "/assets/img/hero-1.jpg",
    heroAlt: "Dettagli floreali",
    content,
    kicker: "29 agosto 2026"
  });
}
