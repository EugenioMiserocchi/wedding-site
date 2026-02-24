import { el } from "../lib/dom.js";
import { envelope } from "../components/envelope.js";
import { countdown } from "../components/countdown.js";

const tiles = [
  {
    title: "Matrimonio",
    kicker: "",
    description: "",
    href: "/details.html",
    image: "/assets/img/hero-1.jpg",
    variant: "cover"
  },
  {
    title: "RSVP",
    kicker: "Conferma",
    href: "/rsvp.html",
    image: "/assets/img/tile-rsvp.jpg",
    variant: "no-image"
  },
  {
    type: "timeline-card",
    title: "Timeline dell'evento",
    href: "/timeline.html",
    image: "/assets/img/tile-timeline.jpg",
    variant: "tall"
  },
  {
    type: "save-date",
    title: "Dettagli",
    href: "/details.html",
    image: "/assets/img/tile-details.jpg",
    variant: "short"
  },
  {
    title: "Dettagli",
    kicker: "Info evento",
    href: "/details.html",
    variant: "details-minimal"
  },
  {
    title: "FAQs",
    href: "/faq.html",
    variant: "faq-round"
  }
];

function tileCard(tile) {
  if (tile.type === "save-date") {
    return el("div", { class: "tile tile-save-date short" }, [
      el("div", { class: "paper" }, [
        el("div", { class: "invite-title" }, "Save the Date"),
        el("div", { class: "date-row" }, [
          el("span", { class: "date-num" }, "29"),
          el("div", { class: "date-meta" }, [
            el("div", { class: "date-month" }, "Agosto"),
            el("div", { class: "date-year" }, "2026")
          ])
        ])
      ])
    ]);
  }
  if (tile.type === "timeline-card") {
    const img = el("img", { src: tile.image, alt: "Timeline dell'evento", loading: "lazy" });
    img.addEventListener("error", () => {
      img.classList.add("is-hidden");
      img.parentElement?.classList.add("image-fallback");
    });

    return el("a", { class: "tile tile-timeline-card tall", href: tile.href }, [
      el("div", { class: "tile__media tile__media--timeline" }, img),
      el("div", { class: "timeline-caption" }, "Timeline dell'evento")
    ]);
  }

  if (tile.variant === "details-minimal") {
    return el("a", { class: "tile tile-details-minimal", href: tile.href }, [
      el("div", { class: "details-minimal__body" }, [
        el("div", { class: "details-minimal__calli" }, "Clicca qui per i"),
        el("div", { class: "details-minimal__title" }, "Dettagli")
      ])
    ]);
  }

  if (tile.variant === "faq-round") {
    return el("a", { class: "tile tile-faq-round", href: tile.href }, [
      el("div", { class: "faq-round__body" }, [
        el("div", { class: "faq-round__calli" }, "Clicca per le"),
        el("div", { class: "faq-round__title" }, "FAQS")
      ])
    ]);
  }
  if (tile.variant === "cover") {
    const coverImg = el("img", { src: tile.image, alt: "Matrimonio Alessia e Matteo" });
    coverImg.addEventListener("error", () => {
      coverImg.classList.add("is-hidden");
      coverImg.parentElement?.classList.add("image-fallback");
    });
    return el("a", { class: "tile tile-cover", href: tile.href }, [
      el("div", { class: "tile__media tile__media--cover" }, coverImg),
      el("div", { class: "tile__overlay" }, [
        el("span", { class: "tile__overlay-title" }, "Matrimonio"),
        el("span", { class: "tile__overlay-subtitle" }, "Alessia · Matteo")
      ])
    ]);
  }

  const img = el("img", { src: tile.image, alt: tile.title });
  img.addEventListener("error", () => {
    img.classList.add("is-hidden");
    img.parentElement?.classList.add("image-fallback");
  });

  const className = tile.variant ? `tile ${tile.variant}` : "tile";
  const body = el("div", { class: "tile__body" }, [
      el("span", { class: "tile__kicker" }, tile.kicker),
      el("h3", { class: "tile__title" }, tile.title),
      el("p", { class: "tile__text" }, tile.description),
      el("span", { class: "tile__cta" }, "Apri")
  ]);

  if (tile.variant === "no-image") {
    return el("a", { class: className, href: tile.href }, [
      el("div", { class: "tile__body" }, [
        el("span", { class: "tile__kicker" }, tile.kicker),
        el("h3", { class: "tile__title" }, tile.title)
      ])
    ]);
  }

  return el("a", { class: className, href: tile.href }, [
    el("div", { class: "tile__media" }, img),
    body
  ]);
}

export function homePage() {
  const target = new Date(2026, 7, 29, 16, 30, 0);
  document.body.classList.add("video-envelope");

  const landing = el("section", { class: "landing" });
  const envelopeEl = envelope(() => {
    document.body.classList.remove("pre");
    document.body.classList.add("site-open");
  });
  landing.appendChild(envelopeEl);

  const hero = el("section", { class: "hero" }, [
    el("span", { class: "pill" }, "29 agosto 2026 · Rimini (IT)"),
    el("h1", { class: "hero__title" }, "Alessia & Matteo"),
    el(
      "p",
      { class: "hero__subtitle" },
      "Una giornata luminosa tra verde, carta avorio e dettagli botanici."
    ),
    countdown(target)
  ]);

  const grid = el("div", { class: "masonry" }, tiles.map((tile) => tileCard(tile)));

  const site = el("div", { class: "site-wrap" }, [hero, grid]);

  return el("main", { class: "home" }, [landing, site]);
}
