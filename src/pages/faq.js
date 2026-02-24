import { el } from "../lib/dom.js";
import { pageShell } from "../components/pageShell.js";

export function faqPage() {
  const qa = (question, answer) =>
    el("div", { class: "faq" }, [
      el("h3", { class: "faq__question" }, question),
      el("p", { class: "faq__answer" }, answer)
    ]);

  const content = el("div", { class: "page-content" }, [
    qa("Posso portare bambini?", "Certo, saranno i benvenuti. Fatecelo sapere nell'RSVP."),
    qa("C'e un parcheggio?", "Si, la villa dispone di parcheggio gratuito in loco."),
    qa("Che tempo fara?", "La cerimonia e prevista all'aperto con piano B interno."),
    qa("Posso fare foto?", "Si, con discrezione. Condividetele con noi a fine giornata.")
  ]);

  return pageShell({
    title: "FAQ",
    subtitle: "Piccole risposte per una giornata serena.",
    heroSrc: "/assets/img/hero-1.jpg",
    heroAlt: "Dettagli carta",
    content,
    kicker: "Domande frequenti"
  });
}
