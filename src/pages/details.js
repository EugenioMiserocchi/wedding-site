import { el } from "../lib/dom.js";
import { pageShell } from "../components/pageShell.js";

export function detailsPage() {
  const content = el("div", { class: "page-content" }, [
    el("h2", {}, "Cerimonia - Chiesa di San Raffaele"),
    el(
      "p",
      {},
      "Indirizzo: Via Agostino Codazzi 28, Rimini"
    ),
    el("p", {}, "Inizio cerimonia: ore 16:00"),
    el("div", { class: "map-embed" }, [
      el("iframe", {
        title: "Mappa Chiesa di San Raffaele",
        src: "https://maps.google.com/maps?q=Via+Agostino+Codazzi+28,+Rimini&z=15&output=embed",
        loading: "lazy",
        referrerpolicy: "no-referrer-when-downgrade",
        allowfullscreen: "allowfullscreen"
      })
    ]),
    el("h2", {}, "Ricevimento - Villa Labor"),
    el(
      "p",
      {},
      "Indirizzo: Madonna di Pugliano 44, Montecopiolo"
    ),
    el("div", { class: "map-embed" }, [
      el("iframe", {
        title: "Mappa Villa Labor",
        src: "https://maps.google.com/maps?q=Madonna+di+Pugliano+44,+Montecopiolo&z=15&output=embed",
        loading: "lazy",
        referrerpolicy: "no-referrer-when-downgrade",
        allowfullscreen: "allowfullscreen"
      })
    ])
  ]);

  return pageShell({
    title: "Dove e Quando",
    subtitle: "Informazioni su cerimonia e ricevimento.",
    heroSrc: "/assets/img/foto-labor.jpg",
    heroAlt: "Villa Labor",
    content
  });
}
