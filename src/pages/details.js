import { el } from "../lib/dom.js";
import { pageShell } from "../components/pageShell.js";

export function detailsPage() {
  const content = el("div", { class: "page-content" }, [
    el("h2", {}, "Dress code"),
    el(
      "p",
      {},
      "Elegante e soffice: tessuti leggeri, toni salvia, avorio e rosa cipria."
    ),
    el("h2", {}, "Location"),
    el(
      "p",
      {},
      "Villa Labor, Rimini. Immersa nel verde, ci accogliera tra giardini botanici e luce dorata."
    ),
    el("h2", {}, "Come arrivare"),
    el(
      "p",
      {},
      "Parcheggio disponibile in loco. Per chi arriva in treno, la stazione di Rimini e a circa 20 minuti."
    ),
    el("h2", {}, "Dove dormire"),
    el(
      "p",
      {},
      "Se desiderate fermarvi, suggeriamo piccoli relais in collina o hotel sul mare con navetta."
    ),
    el("h2", {}, "Regali"),
    el(
      "p",
      {},
      "Il regalo piu bello e la vostra presenza. Per chi desidera, sara disponibile una busta dedicata il giorno dell'evento."
    ),
    el("h2", {}, "Note"),
    el(
      "p",
      {},
      "La cerimonia iniziera puntuale alle 16:30. Arrivate con qualche minuto di anticipo per godervi l'accoglienza."
    )
  ]);

  return pageShell({
    title: "Dettagli del matrimonio",
    subtitle: "Piccole indicazioni per vivere la giornata con leggerezza.",
    heroSrc: "/assets/img/hero-1.jpg",
    heroAlt: "Dettagli botanici",
    content
  });
}
