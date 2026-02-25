import "./styles.css";
import { clear } from "./lib/dom.js";
import { homePage } from "./pages/home.js";
import { detailsPage } from "./pages/details.js";
import { venuePage } from "./pages/venue.js";
import { timelinePage } from "./pages/timeline.js";
import { rsvpPage } from "./pages/rsvp.js";
import { faqPage } from "./pages/faq.js";

const app = document.querySelector("#app");
const page = document.body.dataset.page;
const envelopeOpened = document.cookie.includes("wedding_envelope_opened=1");

const routes = {
  home: homePage,
  details: detailsPage,
  venue: venuePage,
  timeline: timelinePage,
  rsvp: rsvpPage,
  faq: faqPage
};

if (page === "home" && !envelopeOpened) {
  document.body.classList.add("pre");
} else {
  document.body.classList.add("site-open");
}

if (app && routes[page]) {
  clear(app);
  app.appendChild(routes[page]());
} else if (app) {
  clear(app);
  app.appendChild(homePage());
}
