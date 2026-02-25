import { el } from "../lib/dom.js";
import { pageShell } from "../components/pageShell.js";

export function timelinePage() {
  const events = [
    { time: "16:00", icon: "⛪", title: "Cerimonia", place: "Chiesa San Raffaele" },
    { time: "18:00", icon: "🍸", title: "Aperitivo di benvenuto", place: "Villa Labor" },
    { time: "20:00", icon: "🍝", title: "Ricevimento", place: "" },
    { time: "22:00", icon: "🎂", title: "Taglio torta", place: "" },
    { time: "23:00", icon: "🎉", title: "DJ set", place: "" }
  ];

  const content = el("div", { class: "page-content" }, [
    el(
      "div",
      { class: "timeline" },
      events.map((event) =>
        el("div", { class: "timeline__item" }, [
          el("span", { class: "timeline__time" }, event.time),
          el("span", { class: "timeline__icon", "aria-hidden": "true" }, event.icon),
          el("div", { class: "timeline__content" }, [
            el("div", { class: "timeline__desc" }, event.title),
            event.place ? el("div", { class: "timeline__place" }, event.place) : null
          ])
        ])
      )
    ),
    el(
      "p",
      { class: "timeline__note" },
      "Lui ha preparato questa timeline con precisione svizzera. Lei l'ha vista per la prima volta oggi e ha detto \"ma si, piu o meno\". Quindi... aspettatevi sorprese!"
    )
  ]);

  return pageShell({
    title: "Timeline dell'evento",
    subtitle: "Una scaletta dolce per accompagnare ogni momento.",
    heroSrc: "/assets/img/foto-matrimonio_4.jpg",
    heroAlt: "Dettagli floreali",
    content,
    kicker: "29 agosto 2026"
  });
}
