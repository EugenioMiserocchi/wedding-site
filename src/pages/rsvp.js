import { el } from "../lib/dom.js";
import { pageShell } from "../components/pageShell.js";

export function rsvpPage() {
  const form = el("form", { class: "rsvp-form" });

  const field = (label, input) =>
    el("label", { class: "field" }, [
      el("span", { class: "field__label" }, label),
      input
    ]);

  const nameInput = el("input", {
    type: "text",
    name: "name",
    required: "required",
    placeholder: "Nome e cognome"
  });

  const emailInput = el("input", {
    type: "email",
    name: "email",
    required: "required",
    placeholder: "nome@email.com"
  });

  const attendance = el("select", { name: "attendance" }, [
    el("option", { value: "" }, "Seleziona"),
    el("option", { value: "Si" }, "Si, con piacere"),
    el("option", { value: "No" }, "No, non potro"),
    el("option", { value: "Forse" }, "Forse")
  ]);

  const guests = el("select", { name: "guests" }, [
    el("option", { value: "1" }, "1"),
    el("option", { value: "2" }, "2"),
    el("option", { value: "3" }, "3"),
    el("option", { value: "4" }, "4+")
  ]);

  const notes = el("textarea", {
    name: "notes",
    rows: "4",
    placeholder: "Note, intolleranze, richieste speciali"
  });

  const submit = el("button", { class: "btn", type: "submit" }, "Invia RSVP");

  form.append(
    field("Nome e cognome", nameInput),
    field("Email", emailInput),
    field("Parteciperai?", attendance),
    field("Numero persone", guests),
    field("Note", notes),
    submit
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      attendance: attendance.value,
      guests: guests.value,
      notes: notes.value.trim()
    };

    const subject = encodeURIComponent("RSVP Alessia & Matteo");
    const bodyLines = [
      `Nome: ${data.name}`,
      `Email: ${data.email}`,
      `Parteciperai?: ${data.attendance || ""}`,
      `Numero persone: ${data.guests || ""}`,
      `Note: ${data.notes || ""}`
    ];
    const body = encodeURIComponent(bodyLines.join("\n"));
    window.location.href = `mailto:rsvp@example.com?subject=${subject}&body=${body}`;
  });

  const content = el("div", { class: "page-content" }, [
    el(
      "p",
      {},
      "Confermate la vostra presenza compilando il modulo. Si aprira una email precompilata."
    ),
    form
  ]);

  return pageShell({
    title: "RSVP",
    subtitle: "Una conferma dolce ci aiuta a prenderci cura di voi.",
    heroSrc: "/assets/img/hero-2.jpg",
    heroAlt: "Invito",
    content,
    kicker: "Risposta gradita"
  });
}
