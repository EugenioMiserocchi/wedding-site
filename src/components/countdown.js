import { el } from "../lib/dom.js";

function formatNumber(value) {
  return value.toString().padStart(2, "0");
}

export function countdown(targetDate) {
  const wrapper = el("div", { class: "countdown" });
  const items = {
    days: { label: "Giorni", node: el("div", { class: "countdown__item" }) },
    hours: { label: "Ore", node: el("div", { class: "countdown__item" }) },
    minutes: { label: "Minuti", node: el("div", { class: "countdown__item" }) },
    seconds: { label: "Secondi", node: el("div", { class: "countdown__item" }) }
  };

  Object.values(items).forEach(({ label, node }) => {
    node.appendChild(el("span", { class: "countdown__value" }, "00"));
    node.appendChild(el("span", { class: "countdown__label" }, label));
    wrapper.appendChild(node);
  });

  const update = () => {
    const now = new Date();
    const diff = targetDate - now;
    const total = Math.max(0, diff);
    const seconds = Math.floor(total / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    items.days.node.querySelector(".countdown__value").textContent = days.toString();
    items.hours.node.querySelector(".countdown__value").textContent = formatNumber(hours);
    items.minutes.node.querySelector(".countdown__value").textContent = formatNumber(minutes);
    items.seconds.node.querySelector(".countdown__value").textContent = formatNumber(secs);
  };

  update();
  const interval = setInterval(update, 1000);
  wrapper.dataset.interval = interval.toString();

  return wrapper;
}
